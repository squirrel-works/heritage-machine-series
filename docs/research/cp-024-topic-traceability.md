# CP-024 — Source-grounded cross-volume reference and traceability

2027-01-01 UTC. Baseline `8000892414abbd61151b7597b2dcb728a47ee478`, completed CP-023. **Draft research/editorial overlay only; no fabrication, procurement, service, commissioning, operation, publication or production database deployment.**

## Scope

CP-023 expanded the twelve restoration topics and two appendices; CP-024 expands the remaining eight existing topics (calibration, fixtures, modernization, engineering reference) into the same fourteen required HMS-DEC-0011/0027 fields. Accepted DEC-0023 and ADR-0004 each number five volumes; a sixth folder reported historically is an unresolved historical discrepancy, not a newly approved volume. Preserve existing directory and chapter filenames. No revised component, material, tolerance or procedure approved; actual measurements remain absent.

| Volume | Topics in this scope | Editorial checkpoint |
|---|---|---|
| Restoration and service | 12 chapters, 2 appendices | CP-023 |
| Calibration and precision tuning | Reference/instruments; alignment and holds | CP-024 |
| Jigs and fixtures | Interface/datums; fixture qualification | CP-024 |
| Upgrades and modernization | Electrical/restart; guarding/fence/blade/dust | CP-024 |
| Parts/engineering reference | Claim/source control; qualification/release matrix | CP-024 |

## Cross-volume navigation matrix

[Topic traceability CSV](cp-024-topic-traceability.csv) is the single machine-readable **editorial navigation** matrix, one row per substantive topic. Its references are existing CP002-C01–C13 from the [initial claim register](cp-002-claim-register.md), V22-01–06 from [CP-022](cp-022-adversarial-verification.md), HMS-R001–025 from the [research register](register.md), and specific related research document paths. `editorial_checkpoint` names the chapter revision tranche, not an immutable canonical object ID (CP-023 source commit `c672364802eb7e06e5034eaf1e7a1caf611707f9`; CP-024 exact candidate is recorded with the build below). `topic_navigation` means associated subject matter and dependencies; `aggregate_navigation` means an umbrella index/release chapter refers across the research set. Neither asserts every mapped statement is directly reproduced in that chapter, nor that a link is a validated database supports/refutes relation. The primary claim register and correction locators remain authoritative for exact statements. Empty claim or contradiction field means no particular initial ID mapped for this topic, not no supporting evidence.

The corrections V22-01–06 are integrated at the appropriate component/inspection and cross-reference scopes: key length, retainer screw and washer conflict, other washer/bolt nominal conflict, donor description mismatches, rotation-datum distinction, and SKF LTL versus LTPL nuance. CP002-C08/09 lubrication locations remain distinct from the flexible core requirement CP002-C10; C05's 2-in projection applies to tilt adjustment and C06 supplies qualitative parallelism, not numerical release criteria. Source claim, conditional calculation, other specimen and actual qualified measurement are different objects. No fabricated canonical chapter/claim UUID or human ID, confidence score, license row, or test result was added.

The matrix includes a remaining gate per row. It does not implement the accepted canonical database, assign actual asset rights or mark any engineering result verified. Native PostgreSQL/AGE, identity and lifecycle semantics (non-recycling, revision policy, verified-claim evidence, typed UUID consistency), physical and safety evidence, final EDP drawings/engineering content, final rights review and owner disposition remain separate. The accepted 300–500+ page direction is not met by these draft volumes; do not pad them or invent unavailable data.

## Verification

Use the existing [topic structure checker](../../scripts/check-topic-structure.py) and [draft builder](../../scripts/build-draft-volumes.py). The [traceability checker](../../scripts/check-topic-traceability.py) independently enumerates the actual topic files and IDs in the source registers and checks coverage, duplication, path validity, checkpoint tags and remaining gates. No schema or real data change. This ensures structural navigation integrity, not fact/release completeness. Actual build verification will be recorded after exact candidate review.

## Independent work boundary

Source-derived first-pass content now has the required chapter structure and reference-navigation coverage. No accepted design decision was changed. Further substantive engineering (actual repair guidance, loads, drawings, tested procedures, procurement/release) requires the actual machine, appropriate qualified reviewers and approved evidence. Native infrastructure and unresolved lifecycle/authority semantics remain genuine dependencies. Do not force an overall completion percentage or infer an operating release from artifact or structural checks.
