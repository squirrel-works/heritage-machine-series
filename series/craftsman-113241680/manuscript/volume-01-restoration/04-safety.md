# Safety and hold points

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Define independent safety qualifications that must be resolved together before release. A source fact or successful static fit cannot establish safe operation.

## Applicable Models

113.241680 reference. Any modernization, replacement tool or accessory requires configuration-specific review; external workplace standards serve as engineering benchmarks rather than legal determinations for this shop.

## Background

The manual documents an upper guard, spreader and anti-kickback pawls, separate under-table guards, stable fence, retained insert, original locking switch and motor outlet. A complete safety function is not equivalent to possessing one named component. Legacy original hardware does not establish conformity or automatic restart protection.

## Specifications

| Function | Factory identity / qualification |
|---|---|
| Upper guard | 62894, spreader 62861, paired pawls 62879, spring 62519; actual completeness, alignment, movement, condition unknown |
| Below-table protection | 62869/62870 separate from upper guard; interaction with extraction unknown |
| Control | 60374 switch, 60381 outlet, 60256 key; p. 27 manual OFF after outage; no automatic restart safety proven |
| Insert and fence | Retention, alignment, stability, actual blade path and locking independently verified |
| Drive and supply | Casing/ferrule retention, safe lubrication, control and grounding, qualified electrical/mechanical review |

## Analysis

An upper dust hood may intercept chips without providing shielding, anti-kickback or spreader function. A blade and spreader can share a diameter class yet differ in kerf: the two manufacturer examples in CP-007 have .087/.126 and .071/.091 in body/kerf values. A conservative necessary condition is plate thickness < spreader thickness < kerf. Their nominal shared interval (.087,.091) in is only .004 in before any allowance; it is not a selected thickness, tolerance, allowable load or universal rule. A static pass is not evidence of safe loaded operation. MicroJig's documented 90° through-cut restriction is a counterexample to universal compatibility. Further, a power switch or key position does not establish isolation or no-voltage release.

## Required Tools

Safe accessible visual documentation and evidence record. Qualified personnel determine test instrumentation and methods for mechanical and electrical verification. Do not use an unqualified live test setup.

## Required Materials

Only the documented complete configuration and verified compatible parts after engineering review. No blade, guard, control or accessory replacement selected.

## Procedure

**HOLD – isolation and qualification:** no energized inspection, intentional kickback, bypass of protection, destructive testing or trial cuts authorized. Before nonpowered inspection establish disconnected supply, stopped movement and safe access. Do not evaluate inaccessible assemblies by opening them merely to fill a checklist. Refer damaged or incomplete containment, controls, wiring or structural defects for qualified review. Where an operation cannot use standard guarding, separate qualified method required, not created by this chapter.

## Inspection Criteria

Review independent functions, retention, alignment, rated electrical components, actual clearances throughout permitted adjustment, stability, and safe restart behavior. Any missing, damaged or unknown critical function is an active hold; returning one component to service cannot close the whole system.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting hold |
|---|---|
| Switch key removed but unsafe restart or isolation unproved | Qualified control and isolation review |
| Guard interference with fence or dust system | Resolve design conflict, not remove function |
| Wrong blade/spreader or uncaptured lower opening | Retain operation hold pending measured compatible system |
| Unexplained vibration or damage | Stop; investigate structure, drive, arbor and supports |

## Verification

CP-006 and CP-007 established documentary identities, source limits and a bounded recall search; no no-recall certificate or electrical/guarding qualification. OSHA 1910.213 is a workplace benchmark and does not substitute for applicable site review. All physical and owner gates remain open.

## Evidence Level

A for factory identifiers and manufacturer limits, B for necessary geometry and workplace benchmark. No C physical safety checks.

## References

- [CP-006](../../../../docs/research/cp-006-motor-electrical-source-audit.md)
- [CP-007](../../../../docs/research/cp-007-guard-fence-blade-dust.md)
- [CP-009](../../../../docs/research/cp-009-metrology-fixture-readiness.md)
- [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)
- [OSHA woodworking standard](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
