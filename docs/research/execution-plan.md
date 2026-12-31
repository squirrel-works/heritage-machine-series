# Research execution plan

HMS-CP-001 through HMS-CP-008. Research to exhaustion of material accessible evidence, not arbitrary page count.

| Checkpoint | Scope | Exit criterion |
|---|---|---|
| HMS-CP-001 | Reconciliation | Baseline inventory, audit, decision overlay, risk and research registers reviewed |
| HMS-CP-002 | Primary sources | Factory documents, catalogs, historical records and standards cataloged with locators; conflicts recorded |
| HMS-CP-003 | Mechanical | Flex Drive, arbor, bearings, fasteners, castings, adjustment mechanisms; candidate replacements not approved without verification |
| HMS-CP-004 | Electrical and safety | Motor, wiring, switching, guarding, dust and blade compatibility; applicable safety baseline |
| HMS-CP-005 | Restoration/materials | Corrosion, coatings, lubrication, wear, fabrication and maintenance evidence |
| HMS-CP-006 | Precision | Metrology, tolerances, alignment, fixtures and test protocols; uncertainty documented |
| HMS-CP-007 | Infrastructure | Provenance schema reconciliation, migrations/tests, CI and publishing quality gates |
| HMS-CP-008 | Release review | Independent verification, unresolved physical dependencies, fabrication readiness decision |

## Workflow
GitHub is canonical project record. Work on dedicated branches and reviewable PRs; no direct commits to main. Routine research proceeds without unnecessary approvals; unresolved design choices and safety-critical release gates remain explicit. Preserve superseded findings. Public repository: no private information or unauthorized copied OEM material. Research and infrastructure may proceed in parallel. No automatic approval of fabrication or purchases.

## Quality gates
Source-specific citations; distinguish factory data, analysis, measurements, community reports and experiments. Record contradictions and unsuccessful searches. Verify calculations independently where feasible. Test database migrations and builds before claiming success. Reject placeholder or malformed release artifacts. Record missing physical data rather than inventing it.

CP-001 is submitted for review, not merged. CP-002 is next.
