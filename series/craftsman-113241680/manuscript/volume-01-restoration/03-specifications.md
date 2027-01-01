# Specifications

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Provide a compact documentary engineering reference and distinguish nominal design data, candidate catalog data and open tolerances. This section is not a specification release or substitute for the structured registers.

## Applicable Models

Model 113.241680 as documented by Sears 62868. Other models and components are comparators only.

## Background

Factory values from the November 1985 edition may define nominal interfaces or instructions. Actual manufacturing tolerances, revisions, repair history and condition need separate evidence. The source audit confirmed all listed part identifiers but positional fastener discrepancies remain.

## Specifications

| Attribute | Documented reference | Scope/locator |
|---|---|---|
| Saw class | 10 in (254 mm), flexible drive | Cover; not measured capacity |
| Motor reference | 1 HP, 3450 rpm, 110–120 V AC, 60 Hz | p. 5; not actual installed plate |
| Rotation and shaft | CCW viewed from motor shaft end; 5/8 in (15.875 mm) | pp. 5,14; separate from bearing journal |
| Blade bore | 5/8 in (15.875 mm) | p. 39; not bearing bore |
| Bevel adjustment | 2 in (50.8 mm) blade projection limit during tilt | pp. 10,14; not max cutting depth |
| Electrical reference | Grounded 15 A branch, no 230 V conversion specified | pp. 2,5; no actual circuit qualification |
| Rail/fence assembly | Approx. 1/32 in (0.794 mm) clearance over table | p. 21; not lateral accuracy |
| Aligning reference | Blade and fence parallel to slot | pp. 11–12,21–22; no numeric tolerance specified |

## Analysis

An interface value is not generally transferable. A blade bore of 5/8 in and a motor shaft of 5/8 in can coexist with a different arbor bearing journal. Similarly, motor nameplate rpm does not prove blade speed; shaft dynamics, configuration and wear are unmeasured. At the documented reference power/speed only, torque = 745.7 W divided by (3450 × 2π/60) = 2.064 N·m (1.522 ft·lbf). The torque is neither stall torque nor a shaft rating. Reporting precision of 0.001 in for alignment and 0.0001 in for runout describes the standard's format, not a conformance threshold.

## Required Tools

Specification register, parts/fastener records, suitable calibrated instruments if later measured, and source edition images available from the authorized source. No instrument purchases.

## Required Materials

Blank measurement intake; source locators and complete candidate model/suffix data. Actual material, dimensions and allowable fits must be supplied by evidence.

## Procedure

**Procedure HOLD:** use the structured [specification register](../../SPECIFICATIONS.md) as reference, not as a machining sheet. First compare actual label and configuration, then classify each field as documentary, candidate, analytical, observed or unresolved. Escalate discrepancies to the relevant subsystem. Never fill a blank actual dimension using a drawing scale.

## Inspection Criteria

Check units, exact part ID and location, source scope, inequality direction and uncertainty. Keep actual values and acceptance limits separate. Unknown max load, RPM, tolerances, material hardness, coating and physical dimensions remain unresolved.

## Failure Modes and Troubleshooting

| Failure mode | Disposition |
|---|---|
| Nominal or candidate dimension treated as measured | Correct scope; require actual geometry |
| Reporting digits treated as tolerance | Hold; establish acceptance and measurement uncertainty |
| Calculated nominal torque treated as safe design limit | Reject inference; specialist load/dynamics review |

## Verification

Reference arithmetic and CP002-C01–C13 source claims audited; document values survived within stated scope, CP-022 found hardware conflicts elsewhere. Model-specific actual dimensions, continuous load and speed not measured.

## Evidence Level

A for source reference; B for calculation/conversion and candidate fit screening. No C for the subject machine.

## References

- [SPECIFICATIONS.md](../../SPECIFICATIONS.md), [BEARINGS.csv](../../BEARINGS.csv), [LUBRICANTS.csv](../../LUBRICANTS.csv)
- [CP-002 initial claim register](../../../../docs/research/cp-002-claim-register.md)
- [CP-006 motor audit](../../../../docs/research/cp-006-motor-electrical-source-audit.md)
- [CP-008 torque and tribology](../../../../docs/research/cp-008-restoration-tribology.md)
- [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
