# Mechanical interface and datum study

**Draft engineering reference; no fabrication, procurement or operating release.** No commissioning release.

## Purpose

Define the as-found mechanical interface evidence needed before laying out any jig, fence adapter, table extension or insert. Prefer reversible investigation over irreversible holes, rework or guessed dimensions.

## Applicable Models

113.241680 reference geometry is unmeasured. No generic 10-in saw, nominal slot width, related-model hardware or vendor compatibility wording establishes fit.

## Background

The factory table, rail, extensions, insert, fence and moving drive-related hardware form a coupled system. CP-009 defines a prospective datum scheme; CP-007 identifies conditional fence and guarding constraints. Fixture design depends on support, actual load path and access, not just top-view contact geometry.

## Specifications

| Interface | Actual features to record |
|---|---|
| Table and extensions | Depth, seams, top datum and supported area, underside obstructions, stability |
| Miter slots | Actual shape/profile, depth, width and separation, straightness |
| Rails and mounting | Existing hole positions, mounting faces, fastener access and measured load path |
| Insert | Outline, thickness, support pads, locking/retention and permissible travel |
| Cutting/moving envelope | Actual guarded sweep and clearance for applicable configuration |
| Service | Access to controls, lower guards, drive, fasteners, ventilation/extraction |

## Analysis

The INCRA TS-LS compatibility guide identifies standard table depth ≤28 in at the miter slot without router table, possible required bracket geometry, and potential older rear guard/switch interference; these are constraints on that exact product, not a claim the 113.241680 fits. Even a fixture which aligns to a generic 3/4-in bar could have incompatible slot profile, retention or support. CP-022 supplies three original hardware inconsistencies: p.15 vs Fig.1 key length; No.8 vs No.10 retainer screw/washer listing; and plausible negative diametral clearance if 17/64-in washer is placed on 5/16-in bolt. Therefore a drawing or repeated identity cannot establish a hole, washer or mounting fit. Do not resize exact geometry from artwork scale. A nominal fit does not prove stiffness, load distribution, workpiece support or guarding.

## Required Tools

Appropriate camera, safe nonpowered measurements/reference and traceable instruments for chosen fixture interface, actual geometry and clearance record. No approved tool list for fabrication.

## Required Materials

Existing verified machine geometry/interfaces, candidate manufacturer information and qualified structural/fit assessment. No chosen material, fastener, clamp, adapter, CAD or dimensions.

## Procedure

**Procedure HOLD:** document accessible actual support/reference, slot, table, rail/insert, obstructions and service envelope with supply isolated, using CP-009 order. Consider a reversible nonpowered mock-up only after geometry, safe handling, intended tool/accessory and risk review. No new holes, cutting, load tests, material dimensioning or irreversible changes authorized. Inaccessible aspects defer to qualified service.

## Inspection Criteria

Check candidate scope, actual interface, supporting geometry and full permitted motion, with retention, control access, upper/lower guarding and extraction preserved. Record uncertainty/tolerance stack only once actual values and approved acceptance criteria exist. Evidence of fit does not release operation.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting hold |
|---|---|
| Slot profile assumed from generic width | Measure actual cross-section/reference |
| Bracket/hole location inferred from image | Obtain drawing/actual interface; no drilling |
| Mount obstructs guards, switch, dust or travel | Reconsider design while retaining each function |
| Accessory weight/load upsets support | Qualified structural and stability assessment before selection |

## Verification

No actual slots, rail, insert, support or clearance measurements or released CAD. Manufacturer constraints reviewed in CP-007; CP-022 reinforces no fit inference from nominal labels or IDs.

## Evidence Level

A for exact vendor/source reference facts; B for interface/risk reasoning. No C physical fit.

## References

- [CP-007 fence comparison](../../../../docs/research/cp-007-guard-fence-blade-dust.md)
- [CP-009 datum study](../../../../docs/research/cp-009-metrology-fixture-readiness.md)
- [CP-022 source contradictions](../../../../docs/research/cp-022-adversarial-verification.md)
- [INCRA TS-LS compatibility](https://incra.com/info/TS-LS_FenceSystem_RouterTableCompatibility.pdf)

## Revision Notes

2027-01-01 — CP-024: expanded HMS-DEC-0011/0027 fields and applicable CP-022 findings; source scope, accepted decisions and physical/release holds unchanged.
