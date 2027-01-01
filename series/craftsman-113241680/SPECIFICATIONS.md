# Craftsman 113.241680 — documentary specification and qualification register

**Draft, not released for fabrication, procurement or operation.** Current desk reference through CP-022. No specimen measured. Factory values are model-specific; other motor label, candidate catalog and analytical values are separate scopes. The [research register](../../docs/research/register.md) governs unresolved findings.

## Identity and documented configuration (evidence A)

Source S1: Sears manual 62868, SP4768-3, November 1985 printing, [direct scan](https://c.searspartsdirect.com/doc/1107286L). Page numbers below are printed pages. [Initial claims](../../docs/research/cp-002-claim-register.md), [factory visual audit](../../docs/research/cp-006-motor-electrical-source-audit.md) and [donor visual verification](../../docs/research/cp-011-visual-donor-motor-specimen.md) preserve provenance and qualifications.

| Attribute | Factory reference | Location / qualification |
|---|---|---|
| Model and class | 113.241680, 10-in flexible-drive table saw, legs, two extensions and motor | S1 cover; actual label and configuration unknown |
| Specimen identifier | Model/serial plate rear of base | S1 cover; do not publish owner's serial |
| Manual printing | 11/85 | Not machine date or production range |
| Blade bore | 5/8 in | S1 p. 39 accessories; not bearing-journal diameter |
| Tilt adjustment projection limit | 2 in (50.8 mm) | S1 pp. 10,14; no full-height tilt test |
| Motor nominal reference | 1 HP class; 3450 rpm; 110–120 V AC, 60 Hz | S1 p. 5; motor speed not measured arbor speed |
| Supply | Grounded 15 A branch | S1 pp. 2,5; not permission to increase protection or convert to 230 V |
| Motor shaft | 5/8 in, nonreversible CCW viewed from shaft end | S1 pp. 5,14; actual installed shaft unresolved |
| Blade alignment | Rear support movement; front only if necessary | S1 pp. 11–12; no numeric runout/toe-out tolerance established |
| Fence set-up | Approximate 1/32 in clearance over table during rail alignment; parallel to blade and miter slot | S1 pp. 21–22; not a universal fence load/deflection limit |
| Power interruption | Original instructions require manual OFF and key removal | S1 p. 27; no automatic restart protection verified |
| Insert retention | Four adjustment screws; fastener should not deflect insert | S1 p. 10; geometry and installed condition unverified |

## Parts and interfaces

The [parts ledger](PARTS_DATABASE.csv) retains 193 documentary entries with 164 distinct identifiers and source flags. Not a procurement BOM. [CP-003](../../docs/research/cp-003-bom.md) and later audits govern conflicts.

| Assembly | Documentary identifier(s) | Status |
|---|---|---|
| Flexible drive and coupler | 62884, 62867 | Routing, geometry, wear, torque/bend/fatigue limits unknown; CP-022 conflicts in motor key length, retainer thread/washer and motor washer stack |
| Arbor and ball bearing | 62897, 3509 | See [bearing table](BEARINGS.csv); no approved replacement |
| Original motor | 62855 | Standalone catalog conflicts with S1 Fig. 9 capacitor and cord |
| Original fence | 62773 | Restoration and alternate interface lead only |
| Original upper guard system | 62894; spreader 62861; pawls 62879; spring 62519 | All functions needed; do not infer dimensions/strength from art |
| Under-table guards | 62869, 62870 | Separate function, retain in dust-control study |
| Switch/outlet/key | 60374 / 60381 / 60256 | Deliberate restart and isolation require qualified review |

[CP-004](../../docs/research/cp-004-drive.md) documents interfaces. [CP-011](../../docs/research/cp-011-visual-donor-motor-specimen.md) supersedes CP-004 OCR counts: 100/104 paired numbered IDs match 113.241691 in Figures 1–2, including all 52 in Fig. 2. Four differences remain. Neither a shared identifier nor a same-size candidate establishes interchangeability. Motor differs (62963 on 691); 62965 is its manual number. No purchasing decision. [CP-022](../../docs/research/cp-022-adversarial-verification.md) independently reconfirms the 193 part IDs and identifies additional printed hardware/description conflicts; no geometry, fastener or lubricant approved.

## Other specimen, analytical and catalog evidence (not factory specification)

- Public auction reference HE9802, photographed motor model 62855 / C55DFC-2045: 1 HP, 3450 rpm, 120 V/60 Hz single phase, 14.2 A, SF 1.0, sleeve bearings, frame 56, continuous duty, class B, 25°C ambient, code J, SAE 20 oil marking. This is another specimen's motor, not the owner's motor; no OEM/factory/date established. [CP-011 source and image locator](../../docs/research/cp-011-visual-donor-motor-specimen.md).
- 1 HP ≈ 745.7 W; nominal motor reference torque ≈ 2.064 N·m at 3450 rpm; not allowable load, stall torque, shaft rating or power measurement. 120 × 14.2 = 1704 VA apparent input from the photographed plate, not measured real watts.
- [Lubricants](LUBRICANTS.csv) preserve factory regimes and separate modern screens. No modern flexible-core grease approved.
- [CP-007](../../docs/research/cp-007-guard-fence-blade-dust.md) gives conditional blade/spreader, fence, guarding and extraction comparisons; none establishes physical fit.
- [CP-008](../../docs/research/cp-008-restoration-tribology.md) covers preservation and maintenance; no original coating recipe or hazardous constituent established.
- [CP-009](../../docs/research/cp-009-metrology-fixture-readiness.md) defines prospective measurement order; example numbers are synthetic.

## Unknowns and release gates

The actual table/extension/slot dimensions, capacity, arbor speed, runout, bearing seats/markings, flex route/radius, casing/core material, fastener fits, guarding sweeps/stiffness, electrical control ratings, coating identity and condition are not established. Record unknowns explicitly. Start with safe, isolated visual documentation and metrology; reserve internal electrical/rotating-assembly service and operational qualification for qualified personnel. Do not procure from these tables, work on energized assemblies, fabricate from illustrations, or run an incompletely guarded machine. No machine-specific production tolerance, engineering selection or acceptance value is approved by this draft.
