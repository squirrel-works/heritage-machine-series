# Flex Drive

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Document the flexible-drive system, source contradictions, material/lubricant uncertainty and requirements for specialist assessment before considering repair, donor or reproduction. No fabrication or reconditioning sequence is released.

## Applicable Models

113.241680 shaft 62884 and coupling 62867. 113.241691 compared only by verified manual position. 113.241690 and Canadian model leads are catalog-level; no qualified donor.

## Background

The factory documents a removable wound core, casing/liner, unequal ferrules, seating/retention and support, motor coupling and square arbor interface. It addresses lubricant migration, deterioration after storage, damaged wires and resistance from overpacking. No factory winding schedule, material properties, allowable curvature, transient load, fatigue or containment envelope has been recovered.

## Specifications

| Interface | Reference evidence | Qualification boundary |
|---|---|---|
| Motor key 803744-1 / coupler 62867 | p.15: 3/16 × 15/16 in; Fig.1:43: 3/16 square × 5/8 in | Difference 5/16 in; actual key length/fit unknown |
| Small ferrule retainer | p.15 lists 8-32 × 3/8 in, No.8 washers; p.16 and Fig.2:43–44 give 10-32 × 3/8 in, No.10 washers | Incompatible thread designations; actual thread/engagement required |
| Mount washer stack | p.15 17/64 ID versus 5/16 bolt | If same stack nominal clearance −3/64 in; no substitute selected |
| Square core interface | Factory describes approximate engagement states | Across-flats, corner form, depth, travel not specified |
| Lubrication | p.39 minimum operating temperature −40°F (=−40°C); sustained-duty 80–100 h discussion | No universal interval, grease or storage-life qualification |

## Analysis

The 680/691 visual comparison yields 100/104 shared identifiers in Figs.1–2 including all 52 Fig.2 identifiers. Matching IDs do not establish description or wear equivalence: Fig.1:37 9426307 shows Type T versus Type AB and Fig.1:15 STD541031 jam versus ordinary hex wording (CP-022). The 690 and Canadian lead records not image-matched. The 3/16 motor key does not size the square flexible core. Nominal 1 HP/3450 rpm torque ≈2.064 N·m is not a design allowable or stall/transient rating; radius, direction, speed, fatigue, temperature, supports and containment affect service. Manufacturer shaft-selection rotation language refers to the driving end; copying a CCW label from the opposite viewpoint can reverse meaning. Record named reference end before comparison. SKF LGMT2 LTL −30°C fails the nominal −40 screen; LGWM2 and LGLT2 show nominal −40/−50°C LTL but the SKF bearing chart distinguishes +10°C LTPL. Lower startup limit is not reliable delivery/service at that temperature, and rolling-bearing LTPL does not establish flexible-core performance. No modern grease chosen.

## Required Tools

Camera and evidence record for accessible labels/routing, qualified specialist determines appropriate geometry, material and load-assessment tools if shaft service already necessary. No dismantling to obtain data.

## Required Materials

Source-indexed donor metadata, actual specimen condition/geometry and current compatibility specifications required. No shaft, key, retainer hardware, liner, grease, winding or fabrication material selected.

## Procedure

**Procedure HOLD:** with supply isolated document accessible motor/shaft/casing markings and visible support condition, and record uncertainty. Defer internal core/ferrule/socket details until qualified service. A specialist must reconcile key/screw/washer conflicts, measured engagement and routing throughout permitted adjustment, materials, fatigue, torque/speed envelope and containment. No forcing thread, key, ferrule or grease into unknown geometry; no homemade wound shaft, operational fault test or trial substitute.

## Inspection Criteria

Required evidence: actual markings, support/seating, casing condition, core and mating interfaces where safely accessible during qualified service, named rotation datum, proper lubrication regime, assessed curvature and retention. No numeric fit, minimum radius, speed or load limit established. Damaged/worn wires must not be reused (manual p.39).

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting boundary |
|---|---|
| Broken/worn core wires | Replacement required per factory evidence; no approved replacement found |
| Worn square/rounded ends, partial engagement concern | Qualified mating geometry and wear assessment |
| Local rubbing, casing deformation or displaced ferrule | Inspect support/routing and containment in qualified service |
| Excessive/hardened/unknown grease | Condition and material compatibility, not an invented service interval |
| Matched donor ID but description/geometry differs | Retain both records; no interchange claim |

## Verification

CP-004 OCR comparison superseded by CP-011 visual 100/104; CP-022 independently rechecked IDs and added key/thread/washer/direction/LTL-LTPL cautions. Actual shaft condition, dimensions, load and validated replacement remain unresolved.

## Evidence Level

A for source identities/instructions and exact catalog properties, B for arithmetic, incompatibility and specialist requirements. No C on actual drive.

## References

- [CP-004 interfaces](../../../../docs/research/cp-004-drive.md)
- [CP-011 visual donor comparison](../../../../docs/research/cp-011-visual-donor-motor-specimen.md)
- [CP-022 V22-01–06](../../../../docs/research/cp-022-adversarial-verification.md)
- [CP-008 lubrication](../../../../docs/research/cp-008-restoration-tribology.md)
- [Lubricant register](../../LUBRICANTS.csv)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
