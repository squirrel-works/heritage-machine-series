#!/usr/bin/env python3
"""Build draft volumes only; no release/tag/upload or database changes.
Requires Python 3, Pandoc, XeLaTeX, DejaVu fonts, Poppler.
"""
import argparse
import hashlib
import json
import posixpath
from html.parser import HTMLParser
import re
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import quote, unquote, urlsplit
from zipfile import ZipFile

VOLUMES = (
    "volume-01-restoration", "volume-02-calibration", "volume-03-fixtures",
    "volume-04-modernization", "volume-05-engineering-reference",
)
REPO = "https://github.com/squirrel-works/heritage-machine-series"
MANUSCRIPT = Path("series/craftsman-113241680/manuscript")

def run(*args, **kwargs):
    p = subprocess.run(args, text=True, capture_output=True, **kwargs)
    if p.returncode:
        raise RuntimeError(f"{args[0]} failed ({p.returncode}): {p.stderr}")
    return p.stdout, p.stderr

def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()

def source_ast(path, root, ref):
    source = path.read_text(encoding="utf-8")
    if "# Placeholder" in source or not any(w in source.lower() for w in ("not released", "draft engineering reference; no fabrication", "draft engineering reference — no fabrication")):
        raise ValueError(f"Placeholder or missing draft warning: {path}")
    ast = json.loads(run("pandoc", "-f", "gfm", "-t", "json", str(path))[0])

    # Each Markdown file is parsed independently. Repeated topic headings
    # (Purpose, References, etc.) otherwise acquire duplicate IDs when the
    # chapters are assembled into one volume. Namespace per chapter, preserving
    # fragment-only links within that source; file links still point to GitHub.
    prefix = "chapter-" + path.stem + "-"
    header_ids = {}
    def collect(v):
        if isinstance(v, dict):
            if v.get("t") == "Header":
                old = v["c"][1][0]
                if not old or old in header_ids:
                    raise ValueError(f"Missing or duplicate heading ID in source: {path}: {old}")
                header_ids[old] = prefix + old
            for child in v.values():
                collect(child)
        elif isinstance(v, list):
            for child in v:
                collect(child)
    collect(ast)

    def visit(v):
        if isinstance(v, dict):
            if v.get("t") == "Header":
                v["c"][1][0] = header_ids[v["c"][1][0]]
            if v.get("t") == "Table":
                # GFM default-width columns can produce clipped LaTeX tables.
                # Use explicit fractions for the present two- and three-column
                # draft tables; future wide tables need deliberate layouts.
                specs = v["c"][2]
                widths = {2: (0.32, 0.68), 3: (0.21, 0.36, 0.43)}.get(len(specs))
                if widths is None:
                    raise ValueError(f"Table needs reviewed layout: {path}")
                for spec, width in zip(specs, widths):
                    spec[1] = {"t": "ColWidth", "c": width}
            if v.get("t") in ("Link", "Image"):
                target = v["c"][-1][0]
                u = urlsplit(target)
                if not u.scheme and not u.netloc and not u.path and u.fragment and v.get("t") == "Link":
                    old = unquote(u.fragment)
                    if old not in header_ids:
                        raise ValueError(f"Missing source heading fragment: {path} -> {target}")
                    v["c"][-1][0] = "#" + quote(header_ids[old])
                elif u.scheme or u.netloc or not u.path:
                    if u.scheme not in ("", "https", "http") or (u.netloc and not u.scheme):
                        raise ValueError(f"Unsupported URL: {path} -> {target}")
                else:
                    resolved = (path.parent / unquote(u.path)).resolve()
                    if not resolved.is_relative_to(root) or not resolved.is_file():
                        raise ValueError(f"Broken or escaping local link: {path} -> {target}")
                    if v["t"] == "Image":
                        raise ValueError(f"Local figure requires explicit asset/provenance handling: {path}")
                    url = f"{REPO}/blob/{ref}/{quote(resolved.relative_to(root).as_posix())}"
                    v["c"][-1][0] = url + ("?" + u.query if u.query else "") + ("#" + u.fragment if u.fragment else "")
            for child in v.values():
                visit(child)
        elif isinstance(v, list):
            for child in v:
                visit(child)
    visit(ast)
    return ast

class Anchors(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.hrefs = []
    def handle_starttag(self, tag, attrs):
        for field, value in attrs:
            if field == "id" and value:
                if value in self.ids:
                    raise ValueError(f"Duplicate rendered anchor: {value}")
                self.ids.add(value)
            elif field == "href" and value:
                self.hrefs.append(value)

def read_anchors(text):
    result = Anchors()
    result.feed(text)
    return result

def validate_anchors(documents):
    # Keyed by rendered HTML/XHTML member path. For package-local fragments
    # require the exact target document and named ID, not just a matching ID
    # somewhere else in the EPUB. External links are not fetched.
    parsed = {name: read_anchors(text) for name, text in documents.items()}
    for name, doc in parsed.items():
        for href in doc.hrefs:
            u = urlsplit(href)
            if u.scheme or u.netloc or not u.fragment:
                continue
            target = posixpath.normpath(posixpath.join(posixpath.dirname(name), unquote(u.path))) if u.path else name
            if target not in parsed or unquote(u.fragment) not in parsed[target].ids:
                raise ValueError(f"Unresolved rendered anchor: {name} -> {href}")

def font_check(pdf):
    listing, _ = run("pdffonts", str(pdf))
    lines = listing.splitlines()[2:]
    if not lines:
        raise ValueError(f"No embedded fonts: {pdf}")
    # Poppler's final columns are: emb, sub, uni, object ID (two tokens).
    for row in lines:
        cols = row.split()
        if len(cols) < 6 or cols[-5] != "yes" or cols[-3] != "yes":
            raise ValueError(f"Font is not embedded with Unicode mapping: {row}")
    info, _ = run("pdfinfo", str(pdf))
    pages = re.search(r"^Pages:\s+(\d+)", info, re.M)
    if not pages or int(pages.group(1)) < 1:
        raise ValueError(f"No readable PDF pages: {pdf}")
    return int(pages.group(1))

def build(root, out, ref):
    root = root.resolve()
    out = out.resolve()
    if out.is_relative_to(root / "series") or out.is_relative_to(root / ".git"):
        raise ValueError("Draft artifacts cannot be written into manuscript, release, or Git directories")
    out.mkdir(parents=True, exist_ok=False)
    manifest = {"status":"DRAFT_NOT_RELEASED", "source_link_ref":ref,
                "source_hashes":"SHA-256 of actual input bytes; caller must verify ref represents inputs",
                "pandoc": run("pandoc", "--version")[0].splitlines()[0],
                "xelatex": run("xelatex", "--version")[0].splitlines()[0],
                "volumes": []}
    for volume in VOLUMES:
        folder = root / MANUSCRIPT / volume
        if not folder.is_dir():
            raise ValueError(f"Missing volume: {folder}")
        paths = sorted(folder.glob("*.md"))
        if not paths or paths[0].name != "00-frontmatter.md" or paths[-1].name != "index.md":
            raise ValueError(f"Unexpected chapter order: {folder}")
        docs = [source_ast(p, root, ref) for p in paths]
        basic = {"pandoc-api-version":docs[0]["pandoc-api-version"], "meta":{}, "blocks":[]}
        pdf_ast = {"pandoc-api-version":docs[0]["pandoc-api-version"], "meta":{}, "blocks":[]}
        for i,d in enumerate(docs):
            if i:
                pdf_ast["blocks"].append({"t":"RawBlock","c":["latex",r"\clearpage"]})
            basic["blocks"].extend(d["blocks"])
            pdf_ast["blocks"].extend(d["blocks"])
        title = "Heritage Machine Series | " + volume.replace("-", " ") + " | DRAFT"
        with tempfile.TemporaryDirectory(prefix="hms-pandoc-") as td:
            base = Path(td) / "volume.json"
            base.write_text(json.dumps(basic,ensure_ascii=False),encoding="utf-8")
            latex = Path(td) / "pdf.json"
            latex.write_text(json.dumps(pdf_ast,ensure_ascii=False),encoding="utf-8")
            pdf, html, epub = [out / (volume + ext) for ext in (".pdf",".html",".epub")]
            # Consistent compact subsection spacing retains 10pt body and
            # 0.75in margins while avoiding revision-only spill pages in the
            # now structured engineering references. Headings remain with text.
            layout = Path(td) / "reference-layout.tex"
            layout.write_text(r"\usepackage{titlesec}" + "\n" +
                              r"\titlespacing*{\subsection}{0pt}{0.60em}{0.3em}" + "\n" +
                              r"\clubpenalty=10000\widowpenalty=10000\displaywidowpenalty=10000\brokenpenalty=10000" + "\n",
                              encoding="utf-8")
            _, err = run("pandoc", "-f", "json", str(latex), "-o", str(pdf), "--pdf-engine=xelatex",
                         "--include-in-header",str(layout),
                         "-V", "mainfont=DejaVu Serif", "-V","sansfont=DejaVu Sans",
                         "-V","monofont=DejaVu Sans Mono", "-V", "geometry:margin=0.75in",
                         "-V","fontsize=10pt","-V","papersize=letter",
                         "-M",f"pagetitle={title}")
            if "Missing character:" in err or r"Overfull \hbox" in err or "overfull" in err.lower():
                raise ValueError(f"PDF typography warning: {volume}: {err}")
            run("pandoc","-f","json",str(base),"-s","-t","html5","-M",f"pagetitle={title}","-o",str(html))
            run("pandoc","-f","json",str(base),"-t","epub3","-M",f"title={title}","-M","lang=en-US","-o",str(epub))
            validate_anchors({html.name: html.read_text(encoding="utf-8")})
            with ZipFile(epub) as z:
                if z.testzip() or z.read("mimetype") != b"application/epub+zip" or "META-INF/container.xml" not in z.namelist():
                    raise ValueError(f"Invalid EPUB archive: {epub}")
                validate_anchors({name:z.read(name).decode("utf-8") for name in z.namelist() if name.endswith(".xhtml")})
        pages = font_check(pdf)
        manifest["volumes"].append({"volume":volume,"pages":pages,
            "chapters":[{"path":p.relative_to(root).as_posix(),"sha256":sha(p)} for p in paths],
            "outputs":[{"path":p.name,"sha256":sha(p)} for p in (pdf, html, epub)]})
        print(f"{volume}: {len(paths)} source files, {pages} PDF pages, HTML and EPUB built")
    (out / "manifest.json").write_text(json.dumps(manifest,indent=2)+"\n",encoding="utf-8")
    print("Draft build complete. Manual render inspection and technical release gates remain.")

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    ap.add_argument("--output",type=Path,required=True,help="New, non-existing directory for draft artifacts")
    ap.add_argument("--ref",required=True,help="40-character commit SHA used for source links")
    a = ap.parse_args()
    if not re.fullmatch(r"[0-9a-f]{40}", a.ref):
        ap.error("--ref must be a full lowercase commit SHA")
    build(a.root,a.output,a.ref)

if __name__ == "__main__":
    main()
