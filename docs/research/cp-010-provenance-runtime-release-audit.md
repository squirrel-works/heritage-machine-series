# CP-010 | Provenance runtime and publication-readiness audit
2026-12-31; verified baseline 6c0eb674ee2d0bde774dc423b0ffc369390ecbe0. Formal HMS-CP-007/008, HMS-R023/R024/R025. This is a research assessment, not approval to replace the PostgreSQL canonical model, introduce a permanent dependency, or release any material.

## 1. Runtime scope and reproducibility

The CP-001 static database observations were tested on a disposable in-memory instance using [PGlite](https://pglite.dev/docs/about), a WebAssembly build of PostgreSQL, package version 0.6.4. It reported PostgreSQL 19.0 (PGlite 0.6.4), wasm32. Native PostgreSQL server binaries and a container host were not available in the research environment. PGlite with bundled pgcrypto and citext (per [extension documentation](https://pglite.dev/extensions/)) is suitable for this preliminary SQL behavior screen; not a native server/CI/Apache AGE parity qualification. No production database was accessed or populated. All inserted rows were fictional.

Copied exact UTF-8 source strings for all nine schema scripts and three seed scripts from GitHub main; schema source was unchanged by the research PRs. Reproduction: in a disposable copy of this baseline, install pinned @electric-sql/pglite@0.6.4 with scripts disabled, then from that copy's root run `node scripts/audit-provenance-baseline.mjs` (script added in this tranche). Do not run it against a real project database; it internally creates its own ephemeral instance. It reports observations, not a passing production acceptance gate.

## 2. Runtime results
| Case | Observed result | Interpretation |
|---|---|---|
| Apply 001–009 SQL in file order | All nine applied without errors | Baseline DDL loads in this WASM environment. |
| Run each of three seed files separately | All three failed syntax error SQLSTATE 42601 at hash comment | They remain non-SQL placeholders. Do not claim seed success. |
| Check public base tables | 14 tables (12 core, 2 graph); machines and instruments absent | Confirms divergence from ADR-0009. Calibrations contain instrument_name, not a separate instrument identity. No AGE deployment tested. |
| Attempt asset with nonexistent contributor | Rejected, 23503 | Ordinary FK enforcement works (positive control). |
| Insert relationship with nonexistent claim and source endpoints | Accepted | Polymorphic endpoint integrity missing. |
| Insert two events with same kind/action/reason but different UUID and payload | Same computed SHA-256 value | Function hashes identical incomplete input, NOT a collision of SHA-256 itself. Cannot authenticate each complete event. |
| Update synthetic event payload without changing kind/action/reason | Accepted and hash unchanged | Mutation not prevented or reflected in hash. |
| Delete other synthetic event | Accepted | Append-only property not enforced. |
| Add two graph nodes for same kind/object UUID/canonical ID | Both accepted | Projection can duplicate identity. |
| Negative uncertainty, null measurement value/units | Accepted | Draft values need clearly separate state from verified measurements and validation. |
| Claim status "nonsense", confidence 3 | Accepted | No enforced allowed status or confidence range. |
| Update claim created_at | Accepted original overwritten with 2000-01-01 | touch_updated_at does not maintain updated_at or preserve creation timestamp. |
| Insert duplicate canonical claim ID | Rejected, 23505 | Per-table canonical uniqueness works (positive control). |

Specific event digest observed for two synthetic events: ba13c791efa8132e05fdef9a268d46a86bfe433b8d573b80b7b0de779972b2d0. The partial payload concatenation causes identical inputs; adding fields still needs unambiguous canonical serialization and versioning, append-only permissions and independent verification. No claim that a hash alone establishes tamper-proof records.

Static follow-up candidates for a new implementation branch: reconcile machine/instrument IDs and object-kind taxonomy with accepted ADR-0009 rather than silently introducing a second source of truth; define authority and identity uniqueness; ensure endpoint type and existence, valid enum/confidence with explicit draft states, calibration-linked evidence; define revisions/events and immutable audit semantics; rebuild graph from relational objects and edges with deterministic keys. Migration must preserve existing data and account for rejected legacy records, if any. This research does not change the authoritative PostgreSQL/graph decision. Native PostgreSQL, AGE and release CI qualification remain required. Placeholder seed policy also needs actual seed content or intentional enum handling, not just comment syntax changes.

## 3. Document and parts integrity checks

Independently parsed current BOM and FASTENERS as CSV text:
- 193 entries, 164 distinct part IDs, 193 distinct (figure, callout, part number) keys; all rows have expected field count.
- Hardware subset 97 rows, 74 distinct part IDs; exact ordered equality to the hardware=yes filter of full BOM.
- 17 BOM records currently carry review flags. This is a dataset consistency check, NOT confirmation of every transcription, approved part list, quantities, materials or substitutions.
- CP-006 confirmed visible discrepancy rows from actual manual images, CP-007 added spreader set-screw length conflict. Future cross-references should preserve source-specific dimensions, not silently normalize to one part number.

Pulled exact four current printable PDF contents from repository using base64 and ran Poppler pdfinfo on each:
| File | Bytes | pdfinfo exit |
|---|---:|---:|
| calibration-sheet.pdf | 53 | 1 |
| inspection-sheet.pdf | 53 | 1 |
| lubrication-chart.pdf | 53 | 1 |
| maintenance-log.pdf | 53 | 1 |

Each reported missing trailer dictionary/xref; files contain only header and placeholder comment. They are not usable PDFs. Do not advertise or distribute them as ready. Specifications, bearing and lubricant reference files were also placeholders as tested. Initial audit reports no real workflows and many placeholder manuscript/diagram files. The audit does not establish a complete build or rendered publication. The publishing pipeline must use real Unicode fonts, validate page rendering, intact tables/captions and claim provenance, and reject placeholders and unreadable outputs.

The project copyright policy calls for original prose, measured values, drawings and analysis, with exact source links rather than copying the factory manual. New desk research adheres to that boundary; prior historical provenance and source licenses require review before public technical release. Public GitHub research commits are not a formal engineering release.

## 4. Disposition
Research data, source and safety gates have advanced; formal HMS-CP-007 implementation and HMS-CP-008 release review are not closed. No native PG/AGE/CI bake-off, manuscript completion, owner physical measurement, fabrication authorization or project-wide scope decision occurred. Resolve data-model divergence and prepare the build pipeline on separate reviewed changes; do not pretend 193 parts entries or merged checkpoints mean the machine is ready.
