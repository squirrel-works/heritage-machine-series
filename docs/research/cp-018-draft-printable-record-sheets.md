# CP-018 — original draft printable record sheets

2027-01-01 UTC. Baseline `95254a71646c106f8822aba2be13ab11e980082d`. CP-010 identified all four printable PDFs as 53-byte invalid placeholders. Replaced the placeholder bytes in their existing paths with original, static, one-page US Letter blank record forms (handwritten paper workflow), clearly marked **DRAFT — record only; not a safety, service or operation release**. No actual specimen readings, approved tolerances, completed records, purchases or operating approval. No OEM diagrams copied. Source references link to CP-008 or CP-009; keep owner serials/personal information in private records.

| Draft PDF | Purpose | Bytes | SHA-256 |
|---|---|---:|---|
| [Calibration sheet](../../series/craftsman-113241680/printable/calibration-sheet.pdf) | Raw repeats, units, uncertainty and decision fields | 44657 | 5ffc679cf4e3e1db34cf2954b2f9ed81ef1032d06f1328b8c617b1464639a10e |
| [Inspection sheet](../../series/craftsman-113241680/printable/inspection-sheet.pdf) | Safe isolated as-found observation and hold record | 44566 | cf618f857bf89b643a6bf77c0a00edb4b561dcb00fcf6905d5a8ad762e1754d1 |
| [Lubrication chart](../../series/craftsman-113241680/printable/lubrication-chart.pdf) | Factory regimes vs actual lubricant and verification holds | 45039 | e16021628091452d65509d1a1d3012520838d0094161734b7295af37f72415ac |
| [Maintenance log](../../series/craftsman-113241680/printable/maintenance-log.pdf) | Actual events vs follow-up / hold, next due basis | 44432 | a47377d714fb83ee29cf33e15885f80b7c30f64344dd5a58ca027a113ad8564d |

Regenerate with Python 3, ReportLab 4.4.10 and DejaVu Sans regular/bold as used in this test:

```sh
python scripts/build-printable-records.py --output output/records-draft-001
```

Use `--font-dir` for a different local DejaVu font location. The generator writes only to a new output directory. Initial layout assertion identified wrapped header height; corrected and rendered. Initial valid PDF included unused unembedded default Helvetica in resource list; initialized Canvas with embedded DejaVu instead. Clarified damaged-core language to stop use and require qualified replacement. Final rebuild twice produced byte-identical copies on this environment. All four PDFs opened, exactly one 612×792 pt page each, both listed fonts embedded with Unicode mapping, no AcroForm fields expected, exactly one source-link annotation, draft marking established by extraction. Extracted word bounds within checked page margins. All final renders inspected; three pages unchanged pixel-for-pixel after last correction and revised lubrication page inspected separately. No clipping/overlap/missing glyphs found. No cross-environment byte-identical guarantee.

This repairs the malformed artifact defect, not the formal publication-release gate. Physical evidence, technical review, remaining database/AGE/CI and rights approval remain open.
