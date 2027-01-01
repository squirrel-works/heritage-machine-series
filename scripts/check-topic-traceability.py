#!/usr/bin/env python3
"""Verify CP-024 editorial navigation coverage, not canonical provenance or release."""
import argparse
import csv
import re
from pathlib import Path

MANUSCRIPT = Path("series/craftsman-113241680/manuscript")
MATRIX = Path("docs/research/cp-024-topic-traceability.csv")
FIELDS = ("chapter_path","title","editorial_checkpoint","mapping_scope","initial_claim_refs",
          "contradiction_refs","research_direction_refs","related_evidence_docs","remaining_gate")

def get_ids(root, name, regex):
    text = (root / "docs/research" / name).read_text(encoding="utf-8")
    return set(re.findall(regex, text, re.M))

def split(value):
    items = value.split(";") if value else []
    if any(not i or i.strip() != i for i in items) or len(set(items)) != len(items):
        raise ValueError(f"Blank, padded or repeated ID/path token: {value}")
    return items

def safe_file(root, path):
    p = Path(path)
    if p.is_absolute() or ".." in p.parts:
        raise ValueError(f"Unsafe relative path: {path}")
    full = (root / p).resolve()
    if not full.is_relative_to(root) or not full.is_file():
        raise ValueError(f"Missing/escaping file: {path}")
    return full

def check(root):
    root = root.resolve()
    paths = {p.relative_to(root).as_posix() for p in (root/MANUSCRIPT).glob("volume-*/**/*.md")
             if p.name not in ("00-frontmatter.md","index.md")}
    if not paths:
        raise ValueError("No topics")
    expected = (
        get_ids(root, "cp-002-claim-register.md", r"^\| (CP002-C\d+) \|"),
        get_ids(root, "cp-022-adversarial-verification.md", r"^\| (V22-\d+) \|"),
        get_ids(root, "register.md", r"^\| (HMS-R\d+) \|"),
    )
    if tuple(map(len,expected)) != (13,6,25):
        raise ValueError("Unexpected existing register ID counts; review scope instead of guessing")
    seen = set()
    covered = [set(),set(),set()]
    with (root/MATRIX).open(newline="",encoding="utf-8") as stream:
        reader = csv.DictReader(stream)
        if tuple(reader.fieldnames or ()) != FIELDS:
            raise ValueError("Unexpected matrix columns")
        for row in reader:
            if None in row or any(v is None for v in row.values()):
                raise ValueError("Malformed row")
            path = row["chapter_path"]
            if path in seen:
                raise ValueError(f"Duplicate chapter: {path}")
            seen.add(path)
            chapter = safe_file(root,path)
            if path not in paths or chapter.read_text(encoding="utf-8").splitlines()[0] != "# "+row["title"]:
                raise ValueError(f"Unknown chapter or title mismatch: {path}")
            expected_rev = "CP-023" if "volume-01-restoration/" in path else "CP-024"
            if row["editorial_checkpoint"] != expected_rev:
                raise ValueError(f"Incorrect editorial revision: {path}")
            if row["mapping_scope"] not in ("topic_navigation","aggregate_navigation") or not row["remaining_gate"].strip():
                raise ValueError(f"Missing mapping scope/gate: {path}")
            for i,k in enumerate(("initial_claim_refs","contradiction_refs","research_direction_refs")):
                values = set(split(row[k]))
                if not values.issubset(expected[i]):
                    raise ValueError(f"Unknown existing research ID: {values-expected[i]}")
                covered[i].update(values)
            docs = split(row["related_evidence_docs"])
            if not docs:
                raise ValueError(f"Missing evidence path: {path}")
            for doc in docs:
                if not doc.startswith("docs/research/"):
                    raise ValueError(f"Evidence path is not research record: {doc}")
                safe_file(root,doc)
    if seen != paths:
        raise ValueError(f"Missing or extra topics: {paths-seen}, {seen-paths}")
    for have,want in zip(covered,expected):
        if have != want:
            raise ValueError(f"Missing register coverage: {want-have}")
    print(f"PASS {len(seen)} topic rows, {len(covered[0])} initial claims, {len(covered[1])} contradiction refs, {len(covered[2])} research directions")
    print("Editorial navigation only; no source-claim semantic, native/AGE, physical or release approval.")

if __name__ == "__main__":
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root",type=Path,default=Path(__file__).resolve().parents[1])
    check(ap.parse_args().root)
