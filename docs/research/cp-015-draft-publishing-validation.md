# CP-015 — local draft publishing build, typography and input validation

2027-01-01 UTC. Source baseline: `2d950903c0775d2209ed84e9547106a5e3c29016` (CP-014). Formal HMS-CP-007/008. **Research only, no edition or engineering release.**

Created [draft builder](../../scripts/build-draft-volumes.py) and [validation tests](../../scripts/test-build-draft-volumes.py). Use from a clean checkout with Python 3, Pandoc, a functional XeLaTeX installation, DejaVu fonts, and Poppler:

```sh
python scripts/test-build-draft-volumes.py -v
python scripts/build-draft-volumes.py --ref "$(git rev-parse HEAD)" --output output/draft-001
```

The output must be a new directory; the script rejects destinations under the series or Git directories. The caller verifies the ref maps to the actual source bytes (manifest stores SHA-256). No release, tag, upload, remote access, database changes or claim approval. The five existing manuscript volume directories are used without deciding the outstanding five-versus-six-volume structure.

## Actual test

Fetched exact source at baseline, 32 manuscript files plus 20 distinct local link targets. Tested in disposable copy with Pandoc 3.1.11.1 and XeTeX 3.141592653-2.6-0.999996 (TeX Live 2025/dev/Debian). Standard XeLaTeX initially failed due uninitialized format, read-only/missing system filename indexes and undiscovered fonts. An offline cached Tectonic attempt also failed; no engine success claimed for it. Recovered XeLaTeX by generating a format in temporary writable storage, building local filename indexes referencing the already installed TeX data and font directories, and setting TeX format/search and cache variables for that run. No installed system files changed.

| Existing draft volume | Inputs | PDF pages | HTML | EPUB archive |
|---|---:|---:|---|---|
| Restoration | 16 | 16 | Built | Readable ZIP |
| Calibration | 4 | 4 | Built | Readable ZIP |
| Fixtures | 4 | 4 | Built | Readable ZIP |
| Modernization | 4 | 4 | Built | Readable ZIP |
| Engineering reference | 4 | 4 | Built | Readable ZIP |
| **Total** | **32** | **32** | **5** | **5** |

The first complete build exposed clipped table text at the right edge on the fixtures and engineering-reference matrix pages, despite successful engine exit. Set explicit 2- and 3-column width fractions in the Pandoc document AST; rejected unreviewed table layouts. Rebuilt all 15 artifacts. Final PDF renders checked on all 32 pages; 29 pages matched the previously inspected pixels exactly and the 3 changed table pages were individually visually reviewed. Independent extracted word-bound checks passed on all final pages (40 pt side margin threshold). PDF font audit found all listed fonts embedded with Unicode mapping. Page headings extracted from each PDF, HTML and EPUB and compared to all 32 input headings; verified 114 PDF URI links in aggregate, including commit-addressed repository source targets, not live remote availability. All 32 source and 15 output hashes verified against [the observed manifest](cp-015-draft-build-manifest.json). The hashes record this build rather than asserting byte-for-byte reproducibility across environments. Outputs remained local test artifacts, not published.

Seven actual input-validation unit tests passed: reject placeholder, broken/escaping links, unreviewed four-column layout, release/Git destination; verify width transformation and commit-addressed local link conversion. No CI runner test, EPUB conformance checker, accessibility certification, external link-health check, page-by-page full text semantic equivalence proof, or native PostgreSQL/AGE test performed. Current PDF render and typography evidence is not production publication readiness; a future manuscript change requires another render/inspection. The four pre-existing 53-byte invalid printable PDFs remain unrepaired at this checkpoint (CP-010); do not distribute. No physical evidence or design decision changed.
