# CP-021 — Desk-research disposition and owner handoff

**DRAFT: desk investigation advanced to the dependency gate, NOT a fabrication-ready, procurement-ready, commissioned or published engineering reference.** 2027-01-01 UTC. Canonical baseline through CP-020: `3adb3b303f8183d37055cc024b7811bb87c0f1d6`. This records the bounded research outcome, not closure of formal HMS checkpoints.

## Independent work completed

| Area | Result | Limits |
|---|---|---|
| Documentation and source history | Factory 11/85 edition, direct source and page locators; 193 listed part rows / 164 distinct IDs, every identity/page/key visually confirmed; separate 53 factory asterisk occurrences; 680/691 comparison 100/104 identities | Factory contradictions and 17 initial flags remain. No real specimen confirmation or blanket donor interchange. Exact historical catalog page, OEM, plant and production span not established. |
| Mechanical and safety | Drive/arbor/bearing screens, guard and fence interfaces, cutter/spreader and dust checks, motor nameplate lead and electrical switching screen | No safe load/fit or modern replacement approved; no real safety validation. Do not assume the original switch prevents unintended restart. |
| Restoration and metrology | Factory lubricant distinctions, candidate limits, finish and wear risks, isolated prospective measurement order, blank forms, synthetic uncertainty example | No real measurements, actual tolerances, materials or finish qualified. |
| Manuscript and artifacts | First-pass integrated content in the five existing volume directories; actual local PDF/HTML/EPUB build of all five (15 artifacts, 32 PDF pages, embedded Unicode fonts and all page images inspected); four original blank static printable forms generated and inspected | Drafts only. No dimensioned fabrication CAD, published edition, or full EPUB conformance claim. The earlier build is tied to its exact source commit/hashes, not a claim that a later release has passed. |
| Provenance | Baseline audit, additive candidates 010–013, valid seed assertions/no-op, typed identity, event digest and append-only checks, measurement blockers and relational projection | 101 local passing synthetic checks (33 + 30 + 38), no native PostgreSQL/AGE or production migration. No actual records or license assignments generated. |

See [research register](register.md), [execution plan](execution-plan.md), [CP-019 source identity audit](cp-019-full-visual-part-identity-audit.md), [CP-015 build](cp-015-draft-publishing-validation.md), [CP-018 forms](cp-018-draft-printable-record-sheets.md), [CP-020 provenance](cp-020-machine-instrument-projection.md) and [decision reconciliation](../audit/decision-reconciliation.md).

## Owner evidence intake, in practical order

The initial evidence can be gathered without energizing the saw or doing exploratory disassembly. For any handling, first ensure it is isolated from electrical power and follow appropriate safe handling. If there is any doubt about condition, access, or safety, leave it alone for qualified service. Do not run the saw for photographs, conduct energized tests, remove guards solely to collect evidence, or photograph sensitive identifiers for public posting.

| Priority | Evidence or question | Enables | Explicit hold |
|---|---|---|---|
| 1 | Clear existing accessible machine and motor plates (model, rating, rotation, wiring information; retain serial privately), overall photos of as-found saw, stand, accessible table/insert, controls, fence, guard and dust provision | Establish actual variant; identify omitted/damaged visible parts; narrow motor and original guard configuration | No power, disassembly, or purchases |
| 2 | Accessible nonpowered observations: existing slot/table/insert dimensions, visible condition, corrosion/coating, completeness of guard/fence; record instrument and uncertainty instead of nominal guesses | Interface comparison and measurement planning | Do not set a fabrication tolerance from a reference specimen or catalog |
| 3 | During qualified mechanical/electrical service, confirm actual shaft/arbor/bearing IDs and fits, condition, drive geometry/material/clearance, actual wiring and motor/control state, grounding/enclosure, and guard/spreader compatibility | Define valid replacement/load/fit envelope and electrical/safety disposition | No speculative substitute, machining, rewire or operation authorization |
| 4 | Qualified measurement/verification plan using accepted tolerances and traceable instruments; record real measurements, physical protection and performance as appropriate | Validate final choices and release criteria | No simulated or reference measurements treated as specimen evidence |
| 5 | Owner decisions only after evidence: material/component selection, modernization scope, safety disposition, fabrication and commissioning approval | Final engineering and project release | No decision inferred from merge authorization |

Use the [blank record forms](../../series/craftsman-113241680/printable/) and [prospective metrology gate](cp-009-metrology-fixture-readiness.md). Keep raw specimen images, serials, personal information and sensitive records private unless explicitly approved for public inclusion. No request to undertake unsafe testing is made.

## Nonphysical gates

- Native infrastructure: supply or authorize a **disposable** native PostgreSQL/Apache AGE environment, supported version and role/backup strategy before claiming deployment readiness. Execute clean and dirty migration, concurrency, permissions, recovery and graph traversal parity tests; candidate 010–013 status remains research-only. No production data action.
- Publishing: review source-by-source/asset-by-asset rights, unresolved source claims and contradiction flags, chapter and volume coherence, exact release build, visual/font/link checks and EPUB conformance. Original text and code license policies do not authorize copying manufacturer material.
- Organization: five current draft directories and five numbered volumes in ledger/ADR vs a sixth folder reported in historical transcript validation, prospective four-repository architecture, proposed constitution/provenance policy; preserve current tree and prior decisions until a specific owner decision. Not necessary to gather physical evidence.
- History: surviving authoritative records may require catalog/archive access through a library; accessible source leads are recorded in CP-011. No claim of exact historical production details or further paid source access. Do not contact or pay without authorization.

## Formal checkpoint disposition

HMS-CP-001 baseline reconciliation remains documented with unresolved decision history; HMS-CP-002 source identity advanced, specimen/archive evidence unresolved; HMS-CP-003–006 remain physically blocked; HMS-CP-007 remains native/AGE, publishing/release CI and rights-blocked despite substantial local validation; HMS-CP-008 release **not authorized**. No overall percentage is supportable.

Physical engineering is at a useful pause: do not create speculative drawings without new evidence. The later [CP-022 adversarial review](cp-022-adversarial-verification.md) adds source corrections, tested bounded database validation and explicitly identifies remaining independent editorial and provenance work. This is a resumption point, not a declaration that all engineering work is finished. Update the register when physical observations, native test environment, authoritative archival evidence or a project decision actually arrive. Preserve existing evidence and merge research on dedicated branches only.

## Disposable CI candidate

The [provenance research workflow](../../.github/workflows/provenance-research.yml) runs the same private locked npm harness after selected PR and main changes, with read-only contents permission, no retained checkout credential, no package-manager caching, lifecycle scripts disabled, and pinned checkout/setup-node action commits. The action tag-to-SHA mapping and input names were checked in the upstream action repositories; YAML parsed and local `npm ci --ignore-scripts --no-audit --no-fund` (writable cache on the isolated computer) and `npm run check:provenance` passed 101 checks. Remote execution verified: [PR run 53065896186](https://github.com/squirrel-works/heritage-machine-series/actions/runs/53065896186) on `d81bafa1fc4b41034629603eef1b29d30136dd70` and [main push run 53065962600](https://github.com/squirrel-works/heritage-machine-series/actions/runs/53065962600) on `c7f22f29603187b2b4237d80ab0e758eabd6ddc0` both concluded success. Job logs independently show PASS counts 33, 30 and 38 on each run (101 checks each). This documentation-only follow-up is outside the workflow path filters. This does not test native PostgreSQL, AGE, production data or publication; it is not a release pipeline.
