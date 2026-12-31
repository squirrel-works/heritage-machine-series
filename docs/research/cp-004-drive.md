# CP-004 | Flexible drive 62884

## Purpose and scope

Identify donor leads for 113.241680 and define what a shaft specialist would need to evaluate a replacement. Research only. No machine inspection, interchange approval or power test.

## Donor evidence

The service catalog [C] associates 62884-CM with 113.241680, 113.241690, 113.241691 and the -CA variants of the latter two. Its previous ID P28136-CM is a search lead only. Availability requires sign-in. Sears [D] reports discontinued production and no substitute. Neither record establishes current stock.

Prioritize a documented 113.241691 donor over an unidentified cable. Both manuals [A, B] show the same shaft at 2:50, connector at 1:42, motor key at 1:43, support bracket at 1:40, arbor at 2:10 and bearing at 2:42. The 690 and Canadian leads have catalog support only in this review. Require donor model, part markings, condition and dimensional agreement. A seller's model list alone cannot establish serviceability.

The [comparison](cp-004-crosswalk.csv) aligns keys 1–52 in each of figures 1 and 2. Labels describe the 680 side. Of 104 pairs, 87 have identical identifier strings and 17 need review. These are transcription comparisons. A mismatch may reflect OCR, a missing value or an actual revision. A match cannot resolve different tolerances or condition. Excludes unnumbered entries and extra donor keys.

**Motor exception.** A lists 62855. B figure 1 key 45 reads 62965, also the manual number at key 53, while figure 9 says 62963. Preserve both readings pending image and nameplate checks. No motor interchange inferred. Fence assemblies also differ at 1:21. Arbor nut and drive pin at 2:13 and 2:17 remain unresolved.

## Mechanical interfaces

From A, motor and shaft installation steps 3–12 and figures 1–2. Dimensions below describe installation states, not machining tolerances.

| Interface | Factory evidence | What remains unknown |
|---|---|---|
| Motor to 62867 | Key 803744-1 is 3/16 inch square by 5/8 inch long. Two set screws retain the connector. Approximate seated clearance to end shield is 3/8 inch. | Bore, fit and socket geometry. The key does not size the flexible core. |
| Core to arbor | Square drive. About 1 inch exposed beyond small ferrule before engagement and about 3/4 inch inserted. | Across flats, corner form, socket depth and axial travel. Subtracting these two values does not establish end play. |
| Small ferrule | Retainer with three 10-32 by 3/8 inch screws and No. 10 lock washers at arbor housing. | Seat diameter, shoulder and clamping geometry. |
| Motor end | Square core engages connector. Large ferrule seats to bead at motor cap and is supported by paired brackets. | Actual engagement, bead position, support fit and allowable movement. |

## Failure assessment

A, p. 39 describes lubricant movement along the rotating core, hardening in storage, noise, wire damage and resistance from excessive grease. The 80–100 hour discussion concerns sustained use. It cannot certify an unknown stored shaft. The manual calls for replacement of damaged cores. Noise alone cannot locate a fault.

| Observation | Possible mechanism to investigate | Evidence needed |
|---|---|---|
| Broken or worn wires | Core deterioration | Document condition and exclude damaged core from reuse |
| Rounded square or polished tips | Partial engagement or wear | Compare both mating sockets and engagement witness marks |
| Local casing flattening or rubbing | Routing interference or damaged liner | Record path, support condition and minimum radius throughout adjustment range |
| Displaced ferrule | Retention or seating fault | Compare bead, brackets, retainer and end seats with A |

Only the first row reflects an explicit factory rejection criterion. Other rows are engineering hypotheses. Keep the machine unplugged and isolated for documentation. No energized diagnosis is required.

## Reproduction assessment

A establishes a removable wire core, casing liner and unequal ferrules. No verified alloy, winding schedule, hardness, liner material, rated torque, minimum bend radius or fatigue life was recovered. S.S. White [E] relates allowable torque to operating radius and rotation direction. Its cased shaft range is a design reference only. No qualified drop-in replacement was identified.

Before requesting a design review, record the following against a specimen ID with dated photos, instrument, units, resolution and repeated readings. Keep donor and original records separate.

1. Capture saw and motor plates, rotation reference viewed from a named end, markings, brackets and as-found routing. Do not infer continuous output from promotional horsepower.
2. Document casing seat-to-seat length along its centerline, both ferrule profiles, liner and core diameters, free core length and end geometry. Separate unworn surfaces from worn measurements.
3. Map the smallest local radius and clearances across elevation and bevel travel. A straight-line endpoint distance cannot describe this route.
4. Obtain continuous speed and torque, transient load envelope, duty cycle and environmental limits from authoritative data. Require supplier review of direction, fatigue, thermal behavior, lubrication compatibility, end retention and containment before qualification. No test limits can be inferred from nominal fit.

## References and related decisions

- [A — 113.241680, SP4768-3](https://manuals.plus/m/790236c8b1ce546daf45f292a3468b2a53f689bcb4f98fa5065f405696b2988e.pdf#page=16)
- [B — 113.241691, SP4895-4, figures 1, 2 and 9](https://c.searspartsdirect.com/mmh/lis_pdf/OWNM/L0711119.pdf#page=45)
- [C — ToolServiceNet 62884-CM](https://www.toolservicenet.com/en/c//p/P62884-CM)
- [D — Sears model listing](https://www.searspartsdirect.com/model/675oah43fc-000247)
- [E — S.S. White cased shaft selection](https://www.sswhite.net/ready-flex-with-casing)

Extends [CP-003](cp-003-bom.md) under HMS-RP-0001 traceability requirements. No change to accepted design decisions.

## Revision history

2026-12-31 — First donor comparison and reproduction assessment.
