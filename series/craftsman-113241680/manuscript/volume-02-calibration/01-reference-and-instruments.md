# Reference, instruments and uncertainty

**Draft engineering reference; no fabrication, procurement or operating release.** No commissioning release.

## Purpose

Establish a defensible measurement chain for precision inspection before any alignment or acceptance claim. Define the measurand, datum, uncertainty and evidence status independently; this is a metrology reference, not a calibration certificate.

## Applicable Models

113.241680 reference only. Measurement principles may support other verified machines but do not establish common slot geometry, interfaces or tolerances.

## Background

Calibration starts only when the isolated machine is mechanically suitable for the proposed accessible inspection. A stable support/reference, controlled fixture and appropriate instrument are separate from the part being measured. DEC-0008 specifies inch primary, millimetre secondary, degrees, and reporting places of .001 in alignment, .0001 in runout and .01° angular measurement; these are not acceptance limits or instrument accuracy.

## Specifications

| Quantity | Required reference and observation |
|---|---|
| Table surface / extension step | Support, reference path/grid, actual seam and condition |
| Slot geometry | Both slots, profile and width/depth at named positions |
| Radial arbor TIR | Specified surface and angular observations, independent of face measurement |
| Flange-face TIR | Stated face radius, datum and qualified fixture |
| Blade-to-slot and fence | Signed front/rear distances, same marked blade point, actual separation and locking state |
| Stop angle | Reference zero and blade-body surface, actual setting and repeatability |

## Analysis

Illustrative only: CP-009's five synthetic paired gap differences .0021, .0024, .0023, .0022, .0025 in have mean .0023 in, sample s=.00015811 in and u(mean)=.00007071 in. For independent front/rear readings with .0001-in rounding resolution, u(difference)=.0001/√6=.00004082 in. With hypothetical independent calibration .0003 in and repeat-setup .0004 in terms, RSS u_c≈.00050662 in; k=2 gives U≈.00101325 in, interval .001287–.003313 in. A hypothetical |d|≤.003 in limit is indeterminate, not pass. A declared interval rule would pass only if |d|+U≤limit, fail if |d|−U>limit, otherwise hold/retest. No normative saw tolerance, exact 95% coverage or actual uncertainty is implied; covariance and recognized systematic effects may alter budget. For an illustrative signed d=.0023 in across L=8 in, arctan(d/L)=.01647°. TIR is max minus min over the specified measurement; TIR/2 is eccentricity only under the simple circular model, not combined runout, play, fixture or wobble.

## Required Tools

Appropriate traceable dimensional/angle instruments and reference fixtures determined by actual measurand, calibration and access; camera for visual intake. No particular tool purchase or minimum capability approved; electrical or inaccessible internal testing deferred to qualified personnel.

## Required Materials

[Measurement intake](../../templates/measurement-intake.csv), blank records, instrument calibration/conditions data and raw repeat readings when available. Synthetic worked examples remain outside actual records.

## Procedure

**Procedure HOLD:** first identify safe nonpowered accessible measurement and datum. Record setup, instrument ID/calibration/resolution, temperature or relevant environmental effects, condition, sign convention, actual span, raw repetitions and uncertainty budget. Where access, calibration or datum invalid, mark provisional/held; no adjustment or pass/fail merely from displayed digits. Do not force gauges or open assemblies solely for the record. No powered check or trial cut authorized.

## Inspection Criteria

Review each measurand separately; distinguish fixture and reference error, repeatability, lock-cycle effects, calibrated accuracy and uncertainty. Compare only with a justified approved criterion. Uncertain, untraceable or unavailable source/actual measurement retains hold.

## Failure Modes and Troubleshooting

| Failure mode | Troubleshooting response |
|---|---|
| Resolution mistaken for accuracy | Obtain calibration and independent error contributions |
| Invalid reference or fixture movement | Re-establish datum and repeat, not silently average |
| Uncertainty straddles criterion | Indeterminate; preserve raw results and review |
| Radial/axial reading or TIR conflated | Specify surface and geometry; assess actual error model |

## Verification

CP-009 and CP-022 independently checked the synthetic calculation and decision rule. No actual measured table, slot, arbor, angle, fence, instrument or uncertainty at this specimen. Accepted release limits remain missing.

## Evidence Level

B for metrology methodology and synthetic calculations. Future C only with actual traceable measurement; never populate real intake with fictitious values.

## References

- [CP-009 metrology](../../../../docs/research/cp-009-metrology-fixture-readiness.md)
- [CP-022 independent check](../../../../docs/research/cp-022-adversarial-verification.md)
- [Measurements standard](../../../../standards/measurements.md)
- [Units standard](../../../../standards/units.md)
- [NIST TN 1297](https://www.nist.gov/pml/nist-technical-note-1297)

## Revision Notes

2027-01-01 — CP-024: expanded HMS-DEC-0011/0027 fields and applicable CP-022 findings; source scope, accepted decisions and physical/release holds unchanged.
