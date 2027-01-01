#!/usr/bin/env python3
"""Check accepted reference-section structure in a draft manuscript volume.
Not an engineering, factual, safety, or publication validator.
"""
import argparse
import re
from pathlib import Path

SECTIONS = (
    "Purpose", "Applicable Models", "Background", "Specifications", "Analysis",
    "Required Tools", "Required Materials", "Procedure", "Inspection Criteria",
    "Failure Modes and Troubleshooting", "Verification", "Evidence Level",
    "References", "Revision Notes",
)
MANUSCRIPT = Path("series/craftsman-113241680/manuscript")

def check(root, volume):
    folder = root / MANUSCRIPT / volume
    paths = sorted(p for p in folder.glob("*.md") if p.name not in ("00-frontmatter.md", "index.md"))
    if not paths:
        raise ValueError(f"No topic files: {folder}")
    for p in paths:
        text = p.read_text(encoding="utf-8")
        if "Draft engineering reference; no fabrication, procurement or operating release." not in text:
            raise ValueError(f"{p}: missing draft hold")
        if not text.startswith("# "):
            raise ValueError(f"{p}: missing title")
        matches = list(re.finditer(r"^## (.+)$", text, re.M))
        if tuple(m.group(1) for m in matches) != SECTIONS:
            raise ValueError(f"{p}: missing, repeated or reordered reference section")
        for i, m in enumerate(matches):
            body = text[m.end():matches[i+1].start() if i+1 < len(matches) else len(text)].strip()
            if not body or body.lower() in ("tbd", "placeholder", "pending", "hold"):
                raise ValueError(f"{p}: uninformative section {m.group(1)}")
        if not re.search(r"(?m)^- \[.+?\]\(.+?\)", text[matches[-2].end():matches[-1].start()]):
            raise ValueError(f"{p}: no reference links")
        print(f"PASS {p.name}: {len(matches)} populated sections")
    print(f"{volume}: {len(paths)} topics, {len(paths)*len(SECTIONS)} structured fields; documentary structure only")

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    ap.add_argument("--volume", required=True, choices=(
        "volume-01-restoration", "volume-02-calibration", "volume-03-fixtures",
        "volume-04-modernization", "volume-05-engineering-reference",
    ))
    a = ap.parse_args()
    check(a.root, a.volume)
