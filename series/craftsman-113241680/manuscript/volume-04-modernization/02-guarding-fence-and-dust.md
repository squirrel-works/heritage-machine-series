# Guarding, fence, blade and dust

**Draft engineering reference; no fabrication, procurement or operating release.** No commissioning release.

## Purpose

Evaluate modern options without discarding the independent original safety functions or claiming performance on an unmeasured saw. No product recommendation or design released.

## Applicable Models

113.241680 assessed in its actual configuration, which is unavailable. Compare only exact candidate blade/fence/guard products and documented application boundaries.

## Background

Factory upper guard 62894, spreader 62861, pawls 62879 and spring 62519 are distinct from separate lower guards 62869/62870 and retained insert. A fixed spreader is not a close-following riving knife; a dust hood alone is not complete guarding. Fence parallelism and reliable locking matter independently of blade compatibility. ADR-0003 prioritizes verified modern risk reduction over nominal originality.

## Specifications

| Reference | Documented property | Boundary |
|---|---|---|
| Freud LU84R011 | .087 in plate / .126 in kerf | Comparison only |
| Freud LU83R010 | .071 in plate / .091 in kerf | Comparison only |
| MicroJig SteelPro full/thin | 90° through-cut only; stated kerf .118–.145/.090–.118 in | Not universal guard replacement |
| INCRA TS-LS | Catalog constraints incl. standard depth ≤28 in; potential guard/switch interference | No confirmed fit |
| Dual-location extraction | NIOSH laboratory >90% emission reduction in tested configuration | No measured reduction on this saw |

## Analysis

A necessary conservative screening relation plate < spreader < kerf yields (.087,.126) and (.071,.091) in for the two hypothetical blades. Their intersection (.087,.091) is .004 in wide before tolerances, clearance, movement, stiffness or manufacturer requirements; it is not a target or safe machining dimension. Relative nominal kerf reduction (.126−.091)/.126=27.78% is material-removal width only, not motor-power prediction. OSHA 1910.213(c)(2) addresses rigidity, alignment and thickness below kerf for hand-fed circular ripsaws; (e)(2) adds disc-thickness language for resaws. The conservative necessary screen is not a universal regulatory quotation. CP-007 vendor SteelPro scope and original guard functions prevent treating a single splitter as universal replacement. For 4-in inside diameter, A=π(4/12)^2/4≈.08727 ft²; illustrative conveying velocity 2500–4000 ft/min implies 218–349 ft³/min assuming unobstructed flow. Actual duct resistance, collector pressure/curve, hood and capture location, cooling and debris accumulation may change it substantially; a blocked duct refutes diameter-to-flow guarantee. Never seal motor ventilation to achieve assumed capture.

## Required Tools

Safe external visual evidence and appropriate nonpowered metrology of actual interfaces when qualified; airflow/cooling, exposure, structural and operational verification methods determined by competent personnel.

## Required Materials

Actual source, guard/insert/fence, blade and equipment geometry/ratings. No selected splitter, fence, blade, extractor, materials or modifications.

## Procedure

**Procedure HOLD:** with isolated, stationary machine, document accessible guarding, fence/insert, actual blade interface and existing extraction/ventilation. Assess source/actual conflict and all required functions before comparing modernization; guard, switch, support and cooling must remain intact. No engineering drawing, fabrication, purchase, trial cutting, dust generation or deliberate kickback/operating validation authorized; qualified review required for each actual combination.

## Inspection Criteria

Verify complete upper and lower functions, actual alignment/clearance over permitted movement, retention and stable fence lock, blade/kerf and speed compatibility, safe controls, extraction capture and motor ventilation. A successful measurement or nominal compatibility alone cannot establish safe use or exposure compliance.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting hold |
|---|---|
| Fixed splitter/hood used as all-mode guard | Preserve independent safety functions; qualified configuration review |
| Thin blade selected despite incompatible spreader | Reconcile measured actual blade and guard, not nominal class |
| Fence or dust system obstructs controls/guards | Redesign rather than remove protection |
| Hood/duct diameter treated as required airflow | Measure actual capture/pressure/flow and cooling before qualification |

## Verification

CP-007 documentary sources and conditional calculations independently reviewed in CP-022; no actual blade, guard, fence, airflow, motor temperature, fit or exposure test. Bounded recall search is not a no-recall certificate. No hardware selected.

## Evidence Level

A for exact factory/vendor statements, B for necessary screening, lab-context/standards reasoning. No C subject machine measurement.

## References

- [CP-007](../../../../docs/research/cp-007-guard-fence-blade-dust.md)
- [CP-008](../../../../docs/research/cp-008-restoration-tribology.md)
- [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)
- [OSHA 1910.213](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213)
- [NIOSH HC10](https://stacks.cdc.gov/view/cdc/209709)

## Revision Notes

2027-01-01 — CP-024: expanded HMS-DEC-0011/0027 fields and applicable CP-022 findings; source scope, accepted decisions and physical/release holds unchanged.
