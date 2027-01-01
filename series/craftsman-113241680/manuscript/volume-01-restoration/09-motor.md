# Motor and electrical restoration

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Separate original motor and control references from actual installed electrical ratings, service fit and protection. Identify unresolved conflicts and qualified service requirements; no wiring or electrical repair instructions.

## Applicable Models

113.241680 printed motor 62855, not every nominal 1 HP motor. 113.241691 motor 62963 is different; 62965 is that machine's manual number. Other photographed specimen data must retain its own identity.

## Background

The source manual specifies a 110–120 V/60 Hz motor reference, 3450 rpm, 1 HP class, CCW viewed from motor shaft end, grounded supply and a locking switch/outlet. It rejects automatic-reset overload replacement motors and calls for manual OFF after outage. The removable key is ordinary control, not proof of isolation or automatic restart prevention. The separate 62855 service catalog conflicts with the model's Fig. 9.

## Specifications

| Item | Factory/model reference | Evidence gate |
|---|---|---|
| Motor | 62855, 1 HP / 3450 rpm / 110–120 V 60 Hz | Actual plate and condition |
| Capacitor | Fig. 9: 37588; standalone 62855 catalog: 64860 | Actual component type, rating, duty, fit; no supersession verified |
| Cord | Fig. 9: 64258; standalone: 64886 | Actual rating, connection and enclosure; qualified service |
| Control | 60374/60381/60256 | Qualified control, protection, restart and isolation evidence |
| Motor sleeve bearings | SAE 20 mineral oil per actual motor plate | Wick/access/compatibility; no grease substitution |
| Mount stack | p. 15 conflicting nominal 17/64-in washer and 5/16-in bolt | Actual position/stack, no replacement selected |

## Analysis

Photographed HE9802 other specimen: 62855/C55DFC-2045, 1 HP, 3450 rpm, 120 V, 14.2 A, 60 Hz single phase, SF1, continuous, frame56, sleeve bearings, class B, code J, 25°C and SAE20. Apparent input 120 × 14.2 = 1704 VA, not measured real power; real watts depend on power factor and operating state. Nominal motor power/speed cannot determine transient torque, interrupt rating, inrush or grounding. A generic 15 A switch rating is not proof of suitability at 1 HP. CP-006/022 screen Grizzly G8290 (110V/1HP reference) and D4155 (1/2 HP); neither is approved for this installation. CP-022 key and washer conflicts also preclude mechanical interchange from horsepower and frame number alone. A capacitor marked in microfarads alone does not determine duty classification or suitable voltage and connection geometry.

## Required Tools

Accessible camera/label record. Qualified technician determines service and appropriate rated test equipment; no live or charged-capacitor probing instructions, no protection defeat.

## Required Materials

Original identification records; exact product specifications and manufacturer-approved components only after qualified design review. No motor, wiring, capacitor, cord, lubricant product or control purchase/selection.

## Procedure

**Procedure HOLD:** with supply safely isolated document exterior label, visible condition, motor and control identifiers where accessible. Do not open electrical housings or test charged capacitors to satisfy this record. Qualified service must reconcile actual motor/starting components, wiring/ground integrity, branch/interrupt ratings, enclosure, motor protection and deliberate restart requirements. Mechanical fit and rotation from named datum separately qualified. No 230V conversion, live diagnosis, rerouting or intentional home mains faults authorized.

## Inspection Criteria

Verify actual motor and control label, documented ratings/condition, qualified electrical safety assessment, supply suitability and mounting/drive interface. No assumption from an external plate or functional key alone. All protection and restart behavior to be established by competent review before operation.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting boundary |
|---|---|
| Outlet/control permits restart after outage (not verified) | Hold; qualified no-voltage/restart assessment |
| Capacitor/cord conflicting part numbers | Identify exact installed component, duty, rating, fit; no blind substitution |
| Abnormal trips, noise, odor or heating | Remain out of service; qualified root cause review |
| Incorrect mount, shaft or direction | Resolve actual geometry and rotation reference; no forcing |

## Verification

CP-006 primary image audit and CP-011 other specimen photo documented source facts; CP-022 independently checked arithmetic and motor mount conflicts. No installed electrical or mechanical test, no automatic restart function established.

## Evidence Level

A for factory and exact manufacturer labels/parts, B for electrical/fit screening. Other specimen documented evidence only; no C for this saw.

## References

- [CP-006](../../../../docs/research/cp-006-motor-electrical-source-audit.md)
- [CP-011](../../../../docs/research/cp-011-visual-donor-motor-specimen.md)
- [CP-022 V22-01–05](../../../../docs/research/cp-022-adversarial-verification.md)
- [CP-008](../../../../docs/research/cp-008-restoration-tribology.md)
- [Lubricant register](../../LUBRICANTS.csv)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
