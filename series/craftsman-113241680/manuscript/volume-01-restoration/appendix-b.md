# Appendix B — inspection record and service holds

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Provide a reusable record structure for prospective intake, qualified verification and explicit holds. A completed form is not a safety release.

## Applicable Models

113.241680 subject specimen; other models/donors require their own records. No physical data entered.

## Background

CP-009 establishes measurement intake and an uncertainty example; CP-008 prospective maintenance and CP-021/022 owner evidence gate separate documentation from actual checks. The project has original static printable forms, not operative instructions. The provenance test harness and documentary release blockers cannot validate actual measurements or safety.

## Specifications

| Review | Evidence status | Hold until |
|---|---|---|
| Identity and visible condition | Pending | Actual accessible plate and photos |
| Drive and arbor | Pending | Qualified geometry, material/load, retention, wear and fit |
| Electrical/control | Pending | Qualified ratings, isolation, protection and restart assessment |
| Guarding and blade | Pending | Complete safety functions and actual compatibility |
| Calibration | Pending | Instruments, datums, actual uncertainty and accepted limits |
| Restoration/lubrication | Pending | Actual surfaces, condition and compatible process |
| Release | Not authorized | Physical, technical and owner review |

## Analysis

Unknown is not zero, nor is pending a failure or a pass. Track the reference baseline separately from actual measured readings and later service changes. The synthetic example in CP-009 shows uncertainty can cross a hypothetical acceptance limit even when the measurement mean is less than it. An empty database blocker array is not assurance of valid measurement or safe hardware (CP-022); canonical history and release policies still need qualification. For 80–100 h nominal Flex Drive discussion, record hours and storage condition only as actual evidence; it is not a universal interval. Never treat a completed worksheet, PDF rebuild or synthetic test as owner approval.

## Required Tools

Camera/record sheets for accessible visual intake. Qualified personnel choose measurement and safety-check instruments as appropriate; actual capability/calibration required before quantitative claim.

## Required Materials

Blank prospective forms; original photo/observation records and separately identified actual instrument information. Keep serials and owner details private; public reference only authorized technical data.

## Procedure

**Prospective record procedure:** assign specimen reference; record date, exact part/source/condition, instrument and calibration, reference/setup/units, repeated raw readings and uncertainty where applicable, evidence classification, disposition, verifier, next dependency. Use a separate planned/actual flag. If data unavailable mark pending and do not fabricate. Actual service and operational approval remain HOLD. Use prior evidence rather than request unsafe access.

## Inspection Criteria

Review record completeness, authority and source scope. Any unknown critical value, absent qualified reviewer or missing criterion holds final disposition. Keep original observations and record revisions rather than overwrite. No invented due date/service interval. For actual physical checks use appropriate accepted limit, documented uncertainty and decision rule.

## Failure Modes and Troubleshooting

| Failure mode | Disposition |
|---|---|
| Blank recorded as zero or unmeasured as verified | Correct status and preserve evidence, no manufacture of data |
| Synthetic example copied into actual record | Reject; re-establish real raw evidence |
| Approved reference used as operating release | Retain physical/qualified/owner hold |
| Changed calibration or configuration ignored | Re-evaluate dependent results and record revision |

## Verification

Forms in CP-018 were rebuilt byte-identically and inspected in CP-022; no physical inspection record entered. 117 disposable database checks in CP-022 do not qualify native deployment or safety. Next safe intake: accessible plates and photos, no teardown/energization.

## Evidence Level

B for proposed record method and documentary audit. No C measurements. Actual records require separate source, calibrated evidence and reviewer.

## References

- [CP-009](../../../../docs/research/cp-009-metrology-fixture-readiness.md)
- [CP-008](../../../../docs/research/cp-008-restoration-tribology.md)
- [CP-018 form validation](../../../../docs/research/cp-018-draft-printable-record-sheets.md)
- [CP-021 desk readiness](../../../../docs/research/cp-021-desk-readiness.md)
- [CP-022 verification](../../../../docs/research/cp-022-adversarial-verification.md)
- [Blank measurement intake](../../templates/measurement-intake.csv)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
