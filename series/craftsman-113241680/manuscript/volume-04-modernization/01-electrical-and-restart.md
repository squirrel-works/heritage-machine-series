# Electrical controls and restart behavior

**Draft engineering reference; no fabrication, procurement or operating release.** No commissioning release.

## Purpose

Separate switch/control functionality, automatic restart prevention, motor overload/branch protection, protective bonding and safe isolation. Define qualified modernization evidence without wiring or powered test instructions.

## Applicable Models

113.241680 documented 110–120 V AC, 60 Hz, 1 HP motor class. Actual equipment or replacement rating and configuration require verification; 230 V conversion not permitted by the factory document.

## Background

The source manual depicts a grounded supply to a lockable switched outlet feeding the motor; 60374 switch, 60381 outlet, 60256 key. p.27 expressly calls for manual OFF and key removal after an outage. That supports neither an automatic no-voltage release claim nor a safe isolation claim on the actual machine. Manual rejects automatic-reset overload replacement motors. ADR-0003 requires the modern safety baseline while documenting legacy differences.

## Specifications

| Function | Documentary/reference evidence and limit |
|---|---|
| Supply | 110–120 V AC/60 Hz, grounded 15 A branch reference; not circuit redesign or existing site verification |
| Motor | 62855, 1 HP, 3450 rpm class; actual motor/start duty unknown |
| Factory switch/outlet/key | IDs above; manual OFF after interruption, no automatic restart proof |
| G8290 | Catalog 110 V, 1 HP; candidate rating/reference only |
| D4155 | Manufacturer instructions 120 V, 1/2 HP; insufficient stated HP for reference motor |
| Isolation and protective bonding | Separate from ordinary switch/key; competent review required |

## Analysis

An ampere rating alone does not qualify motor start or interruption duty, fault/overload behavior, enclosure or wiring. The D4155's 1/2 HP manufacturer limit contradicts reading a higher ampere label as permission for a 1 HP motor. G8290's matching nominal HP is necessary information but not sufficient; actual load, inrush, enclosure, switch type and protection coordination remain unknown. A key/paddle can control deliberate user actuation without detecting power interruption, and switching OFF is not equivalent to de-energized, verified safe service isolation. OSHA workplace restart and guarding provisions supply useful benchmark reasoning, not a private-shop legal determination. Different actual motor identity, cord and capacitor (model-specific vs standalone service catalog conflict) may invalidate a generic component choice. Repeated trips indicate a condition to assess, not permission to uprate protection.

## Required Tools

Accessible external label documentation and service record; rated test equipment and safe verification methods determined only by qualified electrical specialists after review. No live probing, simulated home-mains fault or charged-capacitor testing described.

## Required Materials

Exact installed plate, motor/control/component identity and manufacturer service/rating materials, qualified circuit and enclosure assessment. No switch, cord, capacitor, circuit layout or replacement selected.

## Procedure

**Procedure HOLD:** with supply disconnected and movement stopped, document exterior cord/controls/motor labels and visible condition only where safe. Defer internal inspection and protection tests to qualified personnel. Evaluate whether actual interruption and restoration provide deliberate restart only, verify protective bonding, ratings and approved installation and safe isolation. No wiring, voltage conversion, energized diagnostic sequence, automatic overload substitution or fault induction authorized. Maintain circuit and safety hold until the actual configuration and tests receive qualified approval.

## Inspection Criteria

Separately record supply/rating, exact equipment, protection/grounding/enclosure suitability, ordinary control, restart behavior and safe isolation evidence. Missing identity, damaged cord, unexplained trips, no proven restart control or incomplete ground/guard system blocks operation.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting boundary |
|---|---|
| OFF/key treated as service isolation | Keep safety hold; qualified isolation review |
| Auto restart after outage not ruled out | Qualified restart assessment, no presumed factory function |
| Switch current number matched but HP/duty incompatible | Reject substitution until actual ratings/operation qualified |
| Electrical faults or repeated trips | Stop and obtain qualified diagnosis; no uprating or defeat |

## Verification

CP-006 visually verified factory source and catalog conflict; CP-011 identifies other specimen only; CP-022 rechecked G8290/D4155 and original outage text. No actual circuit, restart, thermal or grounding verification. No component approved.

## Evidence Level

A for exact manufacturer model and source statements; B for engineering safety/benchmark screening. No subject machine C.

## References

- [CP-006 motor and controls](../../../../docs/research/cp-006-motor-electrical-source-audit.md)
- [CP-011](../../../../docs/research/cp-011-visual-donor-motor-specimen.md)
- [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)
- [ADR-0003](../../../../docs/adr/ADR-0003%20%E2%80%93%20Modern%20Safety%20Baseline.md)
- [OSHA woodworking provisions](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213)

## Revision Notes

2027-01-01 — CP-024: expanded HMS-DEC-0011/0027 fields and applicable CP-022 findings; source scope, accepted decisions and physical/release holds unchanged.
