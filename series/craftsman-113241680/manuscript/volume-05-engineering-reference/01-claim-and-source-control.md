# Claims, sources and scope

**Draft engineering reference; no fabrication, procurement or operating release.** No commissioning release.

## Purpose

Provide a cross-volume lookup and provenance method that distinguishes source claim, observation, analysis, decision and correction. The engineering reference is consulted by individual topic; source traceability is essential but not itself engineering release.

## Applicable Models

113.241680 record, with separately labeled donor/component/manufacturer evidence. Other machine identities are not silently attached. Repository editorial cross-reference is not a production database migration.

## Background

Accepted ADR-0002 source hierarchy, ADR-0007 provenance, DEC-0007 evidence levels and DEC-0016–0019 object identity and relationship requirements govern the project. DEC-0004–0006/ADR-0009 make PostgreSQL canonical and Apache AGE derived, not separate authorities. CP-022 independently identified residual inconsistencies and verified a bounded nonspace correction. Source citation, stable object ID, actual observation and revision/change approval are distinct; the project's accepted identity rules are not fully implemented.

## Specifications

| Record | Documentary scope |
|---|---|
| CP002-C01–C13 | Initial source-specific claim register / locators |
| Parts ledger | 193 identifier rows / 164 distinct IDs; no actual BOM |
| CP-011 / CP-019 | Visual donor and full source-position checks: 100/104 and 193/193 respectively |
| CP-022 V22-01–06 | Printed source conflicts and counterexample/qualification overlay |
| CP-016–022 SQL | Additive disposable integrity/typed links/projection/nonspace candidates 010–014; 117 passing synthetic checks |
| CP-023/024 | Draft structure, cross-reference and tested artifact builds; not publication or database deployment |

## Analysis

Claim IDs CP002-C01–C13 and V22-01–06 are existing research references; do not create fictional canonical UUID/human IDs, licenses, measurements or chapter graph rows to imply database completion. The CP-011 100/104 comparison supersedes historic OCR count; matched IDs are not interchange and differ at fence, miter gauge, trim and motor positions. CP-022 adds same-ID description conflicts, not an interchange approval. Its seven observational counterexamples included whitespace-only fields (bounded 014 correction), stale verified status after calibration change, verified claims without required evidence, typed identity ambiguity, identity reuse and mutable revision. The live blocker view can remain empty without proving valid observation/release; chosen lifecycle/claim/identity and native deployment policies need further review. Hash integrity is not truth, authorship or physical evidence. The accepted non-recycling and revision-history policies remain controlling; unresolved implementation must not be silently substituted.

## Required Tools

Research/source catalog, exact edition/location, repository links, validation scripts and reviewed raw records. Disposable in-memory harness only for prior tests; native/AGE environment and qualified deployment review unavailable.

## Required Materials

Documentary data and approved evidence identifiers only. No actual specimen data, licenses, credentials, raw scans or protected artwork to invent/include; private identifying records handled separately.

## Procedure

**Desk procedure:** link each reference claim to exact edition/page/position and existing research ID; associate topic/revision and evidence class, condition and current disposition. Check later overlays before repeating prior numbers; preserve original record when a claim conflicts or is superseded. [Traceability matrix](../../../../docs/research/cp-024-topic-traceability.md) is an editorial cross-reference, not populated SQL or a new ID registry. Qualified proof, native validation and final rights/release approval remain HOLD.

## Inspection Criteria

Review scope identity, source independence, actual evidence level/locator, related corrections, revision links and required remaining data. Verify links and artifacts but keep outcome distinct from source truth. Missing source, actual observation, rights, qualification or ambiguous typed identity is not a verified claim.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting disposition |
|---|---|
| Catalog ID treated as validated replacement | Retain candidate scope and actual fit hold |
| Later contradiction overwrites old evidence | Preserve both locator and correction revision |
| Synthetic artifact/measurement treated as actual | Reject status; obtain traceable actual record |
| Empty blockers or passing disposable tests treated as native/physical proof | Keep native, evidence and qualified release separate |

## Verification

CP-022 reproduced 101 prior +16 bounded correction tests in WASM, 117 total locally/remote CI; seven baseline counterexamples. CP-023 built 15 artifacts with 46 pages inspected, structure and link/anchor fixes. CP-024 provides the bounded editorial matrix and structure, not data import. No native running PostgreSQL/AGE proof or production data migration.

## Evidence Level

A for exact factory/manufacturer documentation, B for analysis/standards; C only actual recorded measurements. D/E leads are not primary evidence; unknowns remain held. A hash or link alone is not evidence of actual condition.

## References

- [Source catalog](../../../../docs/research/cp-002-source-catalog.md), [claims](../../../../docs/research/cp-002-claim-register.md)
- [CP-011 donor comparison](../../../../docs/research/cp-011-visual-donor-motor-specimen.md), [CP-019](../../../../docs/research/cp-019-full-visual-part-identity-audit.md)
- [CP-020 projection](../../../../docs/research/cp-020-machine-instrument-projection.md), [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)
- [CP-023](../../../../docs/research/cp-023-restoration-reference-structure.md)
- [Decision ledger](../../../../docs/decision-ledger.md)
- [Database README](../../../../database/README.md)

## Revision Notes

2027-01-01 — CP-024: expanded HMS-DEC-0011/0027 fields and applicable CP-022 findings; source scope, accepted decisions and physical/release holds unchanged.
