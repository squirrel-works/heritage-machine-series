# Tools and measurement capability

**Draft engineering reference; no fabrication, procurement or operating release.**

## Purpose

Choose evidence collection tools based on the measurand and required uncertainty rather than the assumed geometry or displayed digits. Distinguish low-risk photographic intake from qualified precision and electrical testing.

## Applicable Models

113.241680. Measurement principles apply conceptually to comparison machines, not assumed common interfaces or tolerance.

## Background

The project accepts inch as primary linear unit, millimetre secondary, angular degrees, and 0.001-in alignment / 0.0001-in runout / 0.01-degree angular reporting precision. No instrument capability or physical tolerances are inferred. Measurement of different surfaces uses different datums and error models.

## Specifications

| Measurand | Suitable capability to evaluate | Datum/limitation |
|---|---|---|
| Identity/condition | Camera, adequate lighting, record | Document exact part and configuration |
| Table/slot | Appropriate dimensional/straightness reference | State reference path and support/temperature |
| Journal and bore | Suitable diameter instruments during qualified access | Axial stations and axes; avoid forcing gauge |
| Radial and face TIR | Indicator/rigid fixture, qualified nonpowered setup | Specify surface and face radius, distinct error sources |
| Blade-slot/fence | Suitable reference and signed paired readings | Same marked point, actual span, repeatability |
| Angle | Verified square/instrument | Record reference; not tooth-tip contact |

## Analysis

Smallest digit is not accuracy. If a synthetic gap difference d=0.0023 in over L=8 in, arctan(d/L)=0.01647°. CP-009's five invented paired differences give mean .0023 in and sample s=.00015811 in; illustrative combined standard uncertainty ≈.00050662 in (independent components assumed), expanded k=2 U=.00101325 in. Hypothetical limit .003 in is indeterminate because .0023+.00101325 exceeds it. Correlated terms change the uncertainty budget. TIR/2 represents radius error only in a simple circular eccentricity model, not a combination of journal, bearing and fixture error.

## Required Tools

Camera and appropriate safe visual access tools first; correct traceable instruments, fixtures, calibration and instructions for dimensional/angle inspection. Qualified technicians choose electrical or hazardous-material instrumentation. Tool ownership and purchase status unknown.

## Required Materials

Prospective blank [measurement intake](../../templates/measurement-intake.csv), raw observation storage and instrument records. No assumed gauge standard or calibrated fixture approved.

## Procedure

**Procedure HOLD for precision work:** define the question, reference datum, expected range and suitable measurement system before measurement. Collect accessible identity photographs and approximate dimensions only if safe; make no precision claim from them. For a qualified measured record, retain raw repeated readings and conditions; compute uncertainty with actual calibration, setup and applicable covariance. If no accepted limit exists, report the result without pass/fail classification. Do not force gauge contact or open an inaccessible assembly solely for data.

## Inspection Criteria

Measurand, datum, instrument ID and calibration, resolution, repeated observations, units, setup, environment and uncertainty method required. Distinguish projected procedure from actual data. Interpretation must use agreed decision rule, not rounded result alone.

## Failure Modes and Troubleshooting

| Failure mode | Disposition |
|---|---|
| Gauge unsuitable or datum moves | Hold measurement; reassess fixture/reference |
| TIR confused with eccentricity or flange face reading | Relabel and re-evaluate actual error model |
| Reading below limit but uncertainty overlaps | Indeterminate; improve evidence or review decision rule |

## Verification

CP-009 example and CP-022 independent check survive as arithmetic only. No actual instrument, measurement, approved tolerance or tool purchase. A calibrated instrument alone does not qualify a measurement.

## Evidence Level

B (metrology methodology, synthetic computation); C only if actual traceable measurements are later recorded. The example is deliberately synthetic and never populates actual intake.

## References

- [CP-009](../../../../docs/research/cp-009-metrology-fixture-readiness.md)
- [CP-022](../../../../docs/research/cp-022-adversarial-verification.md)
- [Measurement standard](../../../../standards/measurements.md)
- [Units standard](../../../../standards/units.md)
- [NIST TN 1297](https://www.nist.gov/pml/nist-technical-note-1297)

## Revision Notes

2027-01-01 — CP-023 expands the historical first-pass chapter into consistent HMS-DEC-0011/0027 reference fields. Incorporates CP-022 evidence scope and applicable corrections. Source facts, accepted decisions and physical holds retained; no new physical measurement, approved material, service procedure or released specification.
