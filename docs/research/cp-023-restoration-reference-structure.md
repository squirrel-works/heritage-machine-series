# CP-023 — Restoration engineering reference structure

2027-01-01 UTC | Source baseline `5c73ac156d1d781e5bca25f3ec34308975c0af3f` (CP-022). **Draft editorial research, not publication, fabrication, procurement, service or operation release.**

HMS-DEC-0011 requires every topic to include purpose, background, specifications, analysis, procedure, inspection criteria, failure modes, verification, evidence level, references and revision notes. HMS-DEC-0027 additionally identifies required tools/materials, applicable models and troubleshooting. The first-pass restoration manuscript was intentionally abbreviated. This checkpoint expands its existing twelve chapters and two appendix references into all fourteen structured fields, maintaining their original filenames, meaning and evidence references. It incorporates the CP-022 corrections and confines physical checks to prospective evidence obligations; procedure holds are substantive safety gates, not new repair steps.

| Scope | Editorial outcome |
|---|---|
| History, identification and specifications | Explicit source/actual distinction, named edition and specimen/donor scope, nominal values and unknowns |
| Safety, tools and preservation | Independent functions, metrology assumptions and safe intake, no energized or exploratory service |
| Cleaning and paint | Material/contamination/compatibility questions, preserve geometry and protected marks, no treatment selected |
| Motor, flexible drive and arbor | Exact interface/source contradictions, conditional numerical screens and qualified service evidence; no substitute or fit approved |
| Reassembly and appendices | Dependency-based physical/release holds, source position and evidence collection, no new commissioning procedure |

CP-022 V22-01 key length, V22-02 retainer hardware, V22-03 washer/bolt stack, V22-04 matched donor IDs with different descriptions, V22-05 direction-reference risk and V22-06 SKF LTL/LTPL distinction are integrated where applicable. No prior claim erased from its original historical record. A benchmark, analytical example, source quote or other specimen is not actual physical verification. No copied OEM artwork, private owner data, invented loads/measurements/tolerances or selected materials. No changes to accepted five numbered volumes or repository organization.

## Qualification

The [topic structure checker](../../scripts/check-topic-structure.py) checks exact section order and populated fields for the selected draft volume; it is not an assertion that a topic is technically complete. The draft builder independently validates local link destinations, Unicode embedded fonts and readable outputs. ### Executed verification

Built from an exact clean checkout of candidate `c672364802eb7e06e5034eaf1e7a1caf611707f9` using the existing local draft publisher (Pandoc and XeLaTeX; the temporary format/cache recovery documented in CP-015, because the default system format was absent). The verification record and manifest are a documentation-only follow-up; no manuscript or builder input changed after that build.

- All 14 topics have exactly 14 populated fields (196 total), including required reference links and draft holds. Six topic-structure regression assertions passed; ten draft-builder tests passed (seven previous plus three regression cases). Checked working tree and exact source reference. Relative links resolved through the publisher AST. No external link availability or DOI/license qualification claimed.
- The first expanded build exposed repeated heading anchors: 14 repeated section IDs each occurred 14 times in one HTML document, despite a successful build. Corrected by namespacing heading IDs per chapter and remapping local fragments; added duplicate/missing-fragment and wrong EPUB-member checks. Chapter links to other source files remain commit-pinned GitHub URLs. Final HTML/EPUB local fragment validation passed. This is not full EPUB conformance.
- Initial restoration layout occupied 35 pages, including revision-only spills and a table cell overlap. Adjusted subsection spacing without reducing the 10pt body/margins, shortened repetitive revision text, clarified table labels and added widow/orphan/hyphenated-break penalties. Final restoration volume: 30 pages (two pages for each of 14 topics, a front page and index). Other four draft volumes remain 4 pages each; 46 PDF pages and 15 artifacts total. No content padding or release artifacts committed.
- Manually rendered and inspected all 46 final pages: 26 restoration pages pixel-identical to the inspected prior render, four changed pages re-inspected, and all 16 unchanged-topic volume pages inspected. Checked text bounds (all word boxes within 40–572pt horizontal and 35–780pt vertical), Unicode mappings and embedded fonts, readable PDF and EPUB ZIP integrity. Independently counted 228 headings each in HTML and EPUB, including 212 in restoration; 150 PDF link annotations across five volumes. No new clipping, overlap, orphan title, blank page or revision-only page observed. Verified all manifest input and output SHA-256 entries. No physical or publication qualification.

[Exact candidate build manifest](cp-023-draft-build-manifest.json) records source and output hashes, versions, page counts and link reference. The three output formats were generated locally only; no release package uploaded or published. The page count is not a claim of completed technical content.

## Remaining gates

CP-024 remains an independent bounded candidate for the other eight substantive topics (calibration, fixtures, modernization and engineering reference), including source/claim/revision cross-reference coverage. The 300–500+ target remains an aspiration subject to useful evidence and technical completeness, not a reason to pad pages. Actual machine identity/photos, dimensions and conditions, qualified service, native PostgreSQL/AGE, unresolved identity/lifecycle/release decisions, rights and owner approval still gate final release. Do not invent specifications, operating procedures or measurements.
