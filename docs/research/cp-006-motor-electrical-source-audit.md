# CP-006 | Model-specific motor, controls and original-source image audit
Date: 2026-12-31. Research only; no installed specimen examined, part ordered, wiring altered, or equipment released for operation.

## 1. Scope and numbering
This is the sixth sequential research tranche after CP-005. The formal execution plan uses HMS-CP-002 for source verification, HMS-CP-003 for mechanical investigations and HMS-CP-004 for electrical/safety investigations. This tranche contributes to all three; it does not close those formal checkpoints. It addresses HMS-R001/R004/R005/R009/R010. Earlier files are retained as historical research records.

## 2. Source provenance and visual verification

Sears' [model-specific manual page](https://www.searspartsdirect.com/manual/675oah43fc-000247/craftsman-113241680-table-saw-parts) links directly to [factory manual 62868](https://c.searspartsdirect.com/doc/1107286L), 52 PDF pages. The back cover was inspected visually and confirms model 113.241680, form SP4768-3 and printing 11/85. This is the same manual edition reported in CP-002, not independent corroboration from a second technical authority. Visually inspected printed pp. 5, 27, 43–51 and back cover (PDF indices 4, 26, 42–51). The p. 44 drawing was inspected for context. No scan image or extended text is republished here.

### Corrections and retained conflicts

| Record | Image result | Disposition |
|---|---|---|
| CP-002/003 model headings pp. 47, 50 | Both images show 113.241680 | Resolve apparent 113.241580 readings as transcription errors for this scan; no evidence of another model on these pages. |
| Fig. 1 key 1, 62894 | Image points to Fig. 5 although guard is Fig. 6, p. 49 | Confirm printed cross-reference error. Use part identity and Fig. 6. |
| Fig. 1 key 27, 60381 | Image points to Fig. 6 although outlet is Fig. 5, p. 48 | Confirm printed cross-reference error. Use part identity and Fig. 5. |
| Fig. 1 key 18, 62873 | Printed inclusion refers to keys 16 and 18 | Self-reference confirmed; do not infer corrected member. |
| Fig. 1 key 26, 62709 | Printed reference is key 24, not 25 | Preserve as printed; verify actual assembly inclusion. |
| Fig. 1 key 12 vs Fig. 2 key 1, STD523110 | 5/16-18, lengths 1 and 7/8 in respectively | Real printed conflict, not OCR. Keep separate by position; specimen required. |
| STD551031 locations 1:28, 2:22, 3:3, 4:3, 7:10, 8:10 | Pp. 43/45/46/47/50 confirm different or incomplete size descriptions | Preserve each position; do not collapse to a single washer. |
| STD541031 at 1:15, 7:12, 8:9 | Fig. 1 identifies jam nut, Fig. 7 ordinary hex with 5/16-18, Fig. 8 shows 5/6-18 | Printed discrepancy; 5/6-18 appears in this page image, not merely OCR. Likely typographic, but intended fastener not yet established by specimen. |
| Fig. 6 assembly number and Fig. 9 key 6 | Fig. 6 lists 62894 as assembly with no key; Fig. 9 has keys 1–5 and 7 only | CP-003 handling confirmed. Do not manufacture missing key 6. |
| 3509 bearing | Fig. 2 key 42 clearly identifies 3509; retaining rings elsewhere marked 5/8 | CP-005 remains conditional; illustration is not a dimensioned bearing drawing. |

No claim that all 193 parts records have been independently verified. The observations above supplement CP-003 and do not silently change transcriptions or procurement status.

## 3. Factory reference electrical boundary (evidence A)

| Attribute | Documented | Limit |
|---|---|---|
| Power | 110–120 V AC, 60 Hz, 15 A branch protection specified; p. 5 | Factory configuration only. No 230 V conversion permitted by manual. This does not establish motor nameplate current. |
| Motor | 3450 RPM design speed and maximum published motor speed; p. 5. Extension-cord table headed 1 HP, 110–120 V | Cross-check installed plate; horsepower alone does not determine current, start torque, overload or permissible shaft load. |
| Rotation | Counterclockwise viewed from motor shaft end; p. 5 | This is a motor datum, not an arbitrary view from the arbor or the operator position. |
| Grounding | Three-conductor grounded supply and protective grounding of motor/tool housing; pp. 2, 5 | Do not use cheater adapters, defeat ground, or infer continuity by appearance. Qualified electrical inspection required. |
| Motor connection | Motor plug connects to switched outlet on box; p. 26 | Keep original interface distinction; no wiring changes based on this report. |
| Control | 60381 outlet assembly, 60374 locking switch, 60256 removable key ordered separately; Fig. 5, p. 48 | Key prevents deliberate operation when removed; does not establish automatic no-voltage protection. |
| Power interruption | p. 27 instructs operator to manually switch off and remove key after loss of supply | Conclude restart prevention is NOT an established automatic factory function; treat as hazardous until inspected. |
| Motor replacement | p. 5 rejects motors with automatic-reset overload protection; Fig. 9, p. 51 cautions that motor repair needs a qualified technician | Do not substitute a motor based only on voltage/HP/RPM. |

Model topology described without wiring instructions: grounded branch source → lockable switched outlet → motor cord → motor → keyed coupling → flexible shaft → arbor. Protective bonding and safe isolation are separate from ordinary control. The removable key and large OFF paddle are not isolation devices. No circuit diagram or component approval.

## 4. Newly located independent parts listing and conflicts

The [Sears catalog for motor 62855](https://www.searspartsdirect.com/model/40nk89nnal-000247/craftsman-62855-power-tool-parts) contains an expanded service breakdown not in the model's p. 51 figure. For example, it indexes rotor 80033, stator 80034, cap 37083 and terminal cover 64088. These are identifiers from the standalone service catalog, not evidence they were installed in every 113.241680 revision. The [second page](https://www.searspartsdirect.com/model/40nk89nnal-000247/craftsman-62855-power-tool-parts?page=2) lists capacitor 64860; page 1 lists power cord 64886. Both show no current manufacturer substitute in the observed listing.

| Component | Model-specific printed Fig. 9 | Standalone catalog | Status |
|---|---|---|---|
| Capacitor | 37588 | 64860, key 14 | Conflict; no supersession chain or electrical rating established. |
| Motor cord | 64258 | 64886, key 16 | Conflict; no verified interchange or wiring termination geometry. |
| Capacitor cover | 37587 | 37587, key 13 | Matching string only; physical fit unverified. |
| Terminal cover | 64088 | 64088, key 24 | Matching string only. |

The separate [37588 part page](https://www.searspartsdirect.com/product/2me8hfg4mp-0009-113/id-37588) is unavailable for purchase at this check and supplies no capacitance or AC voltage rating. Its association with other motor models is not a motor donor qualification. Neither capacitor may be selected without the installed motor/part markings, duty classification, capacitance range, voltage, terminals, enclosure and technician assessment. A start capacitor is not interchangeable with a continuous-duty run capacitor merely by microfarad marking. No live or charged-capacitor test instructions offered; leave this work to a qualified technician.

## 5. Modern restart-prevention screening (evidence A for manufacturer descriptions; B for assessment)

[29 CFR 1910.213(b)(3)](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.213) and [OSHA interpretation, January 31, 2005](https://www.osha.gov/laws-regs/standardinterpretations/2005-01-31) establish a workplace benchmark: woodworking machinery with dangerous unexpected restart needs protection against automatic restoration. The rule is not presented as a determination that a particular private home workshop is legally subject to OSHA. The functional outcome, not the switch's marketing name, is the useful safety benchmark.

| Route | Evidence | Disposition |
|---|---|---|
| Inspect original 60381 | Manual describes mechanical key and manual outage response | Preserve historical reference; no reliance on it as automatic restart prevention. |
| [Grizzly G8290](https://www.grizzly.com/products/grizzly-magnetic-switch-single-phase-110v-only-1-hp/g8290) | 110 V single-phase 1 HP magnetic product; manufacturer describes outage dropout and thermal overload protection | Evidence lead, not approved; full-load/inrush and overload range, ratings/listing, enclosure, instructions and physical access must be verified. |
| [Shop Fox D4155](https://www.grizzly.com/products/shop-fox-120v-magnetic-switch/d4155) | 120 V, manufacturer states 1/2 HP despite up to 16 A claim | Reject as a candidate for factory 1 HP reference. Amperage alone does not establish motor switching capacity. |
| Generic paddle switch | Large actuator aids access but does not necessarily detect interrupted supply | Not qualified without evidence of restart behavior and motor duty rating. |

A qualified electrical professional should verify supply, grounding, cord integrity, enclosure, motor nameplate ratings, protective device coordination, secure OFF action, prevention of uncommanded restart and deliberate restart after interruption under controlled conditions before any operation. Never increase breaker size to mask trips. No brake added: factory p. 27 cautions rapid switching can loosen the arbor nut; dynamic braking would require dedicated drive/load and fastener qualification. The isolation function for maintenance must not depend on ordinary switch or removable key.

## 6. Required evidence and release gate

Nonpowered as-found record (only when accessible safely): model, serial, motor plate (voltage, full-load amperes, frequency, speed, HP, duty, thermal protection, service factor if present), original and modified control housing/labels, cord and grounding connection, shaft and support geometry per CP-004, visible damage and guard condition. Record missing data as unknown. Motor internal parts and capacitance markings may be gathered during qualified professional service, not by an unqualified person opening electrical housings.

No purchase, substitute, energized test or fabrication release. Next separately: guard, spreader, pawls, blade compatibility, fence and metrology; then restoration/materials and other formal execution plan tracks. 
