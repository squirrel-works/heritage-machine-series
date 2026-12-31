# CP-009 | Metrology, fixture interfaces and qualification plan
2026-12-31. Formal HMS-CP-006; HMS-R012, R013, R020, R025. Desk study only. This document does not authorize running the saw or building fixtures to unmeasured geometry.

## 1. Baseline and evidence

[Factory manual 62868](https://c.searspartsdirect.com/doc/1107286L), pp. 10–14 (insert, heeling and tilt), 18–25 (extensions, fence, spreader and miter gauge) provides qualitative targets and model-specific adjustment locations. CP-006 and CP-007 document page-image checks. [OSHA 1910.213(a)](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213) requires secure bearings, fence lock preserving alignment, and appropriately aligned grooves in the workplace setting; these are useful safety benchmarks and not a statement of private-shop legal applicability. No actual instrument or machine performance has been observed.

Repository [measurement standard](../../standards/measurements.md) and [template](../../shared/templates/measurement-template.md) govern recording. The standard's 0.001 in alignment or 0.0001 in runout reporting places are not acceptance limits and do not create instrument capability.

## 2. Datum scheme and order

Protect safety first: machine disconnected, blade stationary, and stored energy isolated. Before any powered check, electrical, guarding, drive and structural release gates must be individually satisfied and assessed by qualified personnel. Inaccessible/internal measurements wait until qualified service; avoid unnecessary disassembly.

| Order | Measurand / functional datum | Record before any adjustment | Dependencies / cautions |
|---|---|---|---|
| 1 | Machine identity and as-found photos | Model, actual motor and installed hardware, date, configuration, modifications | Distinguish reference model from specimen. Keep personal identifiers private. |
| 2 | Base stability and table surface | Support locations, table grid, straightedge paths, extension seams | No twist assumed; inspect cast/table support and fasteners first. |
| 3 | Miter-slot geometry | Both slots, widths at multiple stations, depths and profiles, alignment relative to baseline slot | Slot width/depth is not established by generic 3/4-in standard assumption. |
| 4 | Arbor journal and flange | Distinct radial total indicator reading (TIR), axial face TIR at stated radius, observable play | Access only during qualified service; separate spindle/hub/fixture contributions, don't confuse TIR with radius error. |
| 5 | Blade-to-slot heel | Same marked point at front/rear; actual separation, signed readings, height and angle, repeat | Separate repeatability and fixture compliance. A straight blade itself is not a calibrated reference. |
| 6 | Blade-to-table angle | Verified reference square or appropriate inclinometer; locked 90/45 readings, zero reference | Don't reference teeth; follow OEM elevation restrictions, check swept insert clearance. |
| 7 | Fence | Front/rear signed gap at multiple candidate positions before/after lock, repeat lock cycles, face straightness | Align to verified blade/slot reference; avoid toe-in and do not invent toe-out specification. |
| 8 | Spreader, guard, anti-kickback and insert | Thickness, symmetry, clearance through permitted positions, retention and functional completeness | Confirm after alignment; cannot infer from fence fit; no deliberately induced kickback. |
| 9 | Maintenance & jig geometry | Measured rail/slot/insert dimensions, fixture sweep, stability and guards | No drawing released before inspection. |

Manual p. 11 adjusts rear support bearing to correct heel, front if needed; do not apply another model's trunnion method. p. 12 requires clearance at both vertical and bevel positions. p. 21's approx. 1/32-in rail/fence height is an assembly reference, not lateral error acceptance.

## 3. Error definitions and prospective calculations

A recorded front-to-rear gap difference d = rear gap - front gap needs a sign convention referring to the blade side being measured; specify whether positive increases clearance at exit. Report d and actual measurement span L, not “mils per 10 inches” without conversion. Angular error = arctan(d/L). Numerical example for d = 0.0023 in and L = 8 in gives 0.01647 degrees (small-angle estimate d/L × 180/pi agrees). This is an invented geometry example, not a tolerance or reading.

TIR = maximum observed indicator reading minus minimum observed reading over a documented full hand rotation on the specified accessible surface, with rigid reference and power disconnected. A TIR/2 eccentricity estimate is valid only for a simple centered circular error model; combined bearing play, nonroundness, fixture movement, face flatness, and angular wobble mean it cannot be taken as arbor eccentricity by default. Raw samples and angular positions matter. Repeat with changed fixture orientation to reveal setup bias; inspect setup and traceable standards before changing parts.

[NIST Technical Note 1297](https://www.nist.gov/pml/nist-technical-note-1297), §§2–5 and Appendix B, distinguishes uncertainty contributions from measurement results. Use repeatability of independent paired measurements and calibration/fixture effects, not the smallest digit alone. Include covariance where effects are correlated. [Mitutoyo's dial test indicator explanation](https://www.mitutoyo.com/fan-parter-video/what-is-cosine-error/) is a reminder to control contact direction and consult the specific instrument instructions rather than assume one correction formula fits all indicators.

### Worked uncertainty example (invented values only)

Paired gap differences: 0.0021, 0.0024, 0.0023, 0.0022, 0.0025 in. Mean 0.0023 in, sample standard deviation 0.00015811 in, standard uncertainty of mean 0.00007071 in. Suppose separate independent rounded front and rear readings at 0.0001-in resolution give difference uncertainty 0.0001/sqrt(6) = 0.00004082 in; calibration uncertainty assigned to difference 0.0003 in and repeat setup bias uncertainty 0.0004 in. These terms are only illustrative; actual components can correlate or overlap, in which case do not double count.

Root-sum-square of these standard uncertainties is 0.00050662 in. With illustrative coverage factor k=2, expanded uncertainty U=0.00101325 in. Range 0.00128675–0.00331325 in. A hypothetical symmetric acceptance limit |d| <= 0.003 in would be **indeterminate**, not pass merely because 0.0023 < 0.003. Use a declared decision rule such as pass only if |d| + U <= limit; fail if |d| - U > limit (otherwise hold/retest). Coverage factor does not automatically guarantee exact 95% coverage; actual budgets and distributions must be established. No real limit approved and no uncertainty claimed for the saw.

## 4. Fixture investigation matrix

These are original interface questions, not build dimensions. Use existing factory hardware when safe and serviceable. All alternative concepts require documented guard and clearance provisions, configuration-specific testing and final approval.

| Fixture | Unmeasured interfaces | Functional release check |
|---|---|---|
| Crosscut sled / panel sled | Slot form, separation, bar clearance, blade access and fence height, table usable space, mass and stop | Stable guidance, no unintended contact with cutting envelope, preserve guarding, prevent hands near blade path, support panel without tipping or trapping cutoff. |
| Box-joint, tenon, taper, spline guides | Tool permitted by exact saw manual; fixture travel, work retention and hold-down, slot/rail relation | Use only approved operation and tool/guard combination; no clamp or body intruding into tool path; no unsupported tolerance. |
| Zero-clearance insert | Throat outline, thickness, support pads, retention scheme, screws, swept blade clearance throughout permitted range | Fit flush and securely retained, no lifting or rubbing; each blade/insert/guard combination qualified separately. Don't size from a picture. |
| Outfeed or extended support table | Top height, extension seams, floor space, leg/support capacity and saw's stability | No workpiece snag; guide/guard/switch unimpeded; large load supported independently where necessary. |
| Router-table extension | Top/interface envelope, motor/drive travel, separate router guard and powered controls, support | Distinct tool safety assessment; no plan assumes generic wing fits or that an extension can bear loads unsupported. |

No powered five-cut test or trial cut authorized. A future crosscut square test would require released machine and fixture, suitable guarding, stable work support, measured stock reference and repeatable measurement procedure. Static squareness is a separate check from loaded cutting accuracy.

## 5. Reusable blank intake record

Use [proposed intake CSV](../../series/craftsman-113241680/templates/measurement-intake.csv) as a header-only capture template complementing the existing measurement record. Use unique specimen and measurement IDs, units, setup, instrument and calibration, raw data, environmental conditions as relevant, uncertainty method and status. Never treat blank/unknown as zero; no sample rows in the real-data space. Store the raw observations separately and link the evidence. Fictional example above is intentionally outside the measurement folder.

Minimum collection from an accessible machine: model/serial (private), motor label, complete and underside photos, guard state, clearances, actual slot/top/insert dimensions, bearing/core markings if safely accessible during qualified service. Do not require an expensive calibrated system merely to capture photos and approximate geometry useful for further planning. Precision data and release decisions remain separate.

## 6. Disposition

Engineering desk methods developed, not yet executed; no measured calibration, dimensioned jig plans, quantitative alignment release, or fabrication approval. Unknown specimen geometry and safety conditions remain explicit blockers for final drawings, replacement selection and commissioning.
