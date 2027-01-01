# Research register — Craftsman 113.241680
2027-01-01 current-state overlay through CP-015. This register supersedes the initial status descriptions only; existing decisions, evidence and formal execution plan remain intact. GitHub is authoritative. Sequential research tranche numbers CP-002–015 are not the same as the eight formal HMS-CP gates in [execution-plan.md](execution-plan.md). PR merge records preserve evidence, not gate closure or engineering approval.

## Current status (all open except limited documentary tasks)
| ID | Investigation | Evidence / current status | Formal checkpoint |
|---|---|---|---|
| HMS-R001 | Factory documentation | Original direct [Sears PDF](https://c.searspartsdirect.com/doc/1107286L), edition pictured; [CP-002](cp-002-source-catalog.md), [CP-006](cp-006-motor-electrical-source-audit.md); alternate sources and full visual audit incomplete. | HMS-CP-002 |
| HMS-R002 | Model identification | Factory 113.241680 reference confirmed; specimen photos/label pending. | HMS-CP-002 |
| HMS-R003 | Manufacturing history | Printing date 11/85 verified; [CP-011](cp-011-visual-donor-motor-specimen.md) identifies institutional 1985–86 catalog holding, but exact page and production range/facility/OEM unresolved. | HMS-CP-002 |
| HMS-R004 | Factory specifications | [CP-002 claims](cp-002-claim-register.md), [CP-006](cp-006-motor-electrical-source-audit.md), [CP-008](cp-008-restoration-tribology.md); manual values not specimen measurements. [CP-012 machine specification](../../series/craftsman-113241680/SPECIFICATIONS.md) consolidates these by evidence scope. | HMS-CP-002 |
| HMS-R005 | Complete parts inventory | [193 entries](../../series/craftsman-113241680/PARTS_DATABASE.csv), 164 identifiers, 17 flags, [BOM report](cp-003-bom.md); structural consistency checked, source conflicts confirmed; detailed scan/specimen comparisons remain. | HMS-CP-003 |
| HMS-R006 | Flex Drive engineering | [CP-004](cp-004-drive.md) interface and donor leads; installed condition and loads unknown. | HMS-CP-003 |
| HMS-R007 | Flexible shaft replacement feasibility | [CP-011](cp-011-visual-donor-motor-specimen.md) visual donor ID comparison 100/104; no qualified shaft, material/winding/liner, operating radius or safe load envelope known. CP-004, CP-008. | HMS-CP-003 |
| HMS-R008 | Arbor bearing cross-reference | [CP-005 conditional NTN bore alternatives](cp-005-arbor.md); [machine bearing register](../../series/craftsman-113241680/BEARINGS.csv); actual markings and fits missing; no procurement approval. | HMS-CP-003 |
| HMS-R009 | Motor engineering and restoration | CP-006 + CP-011; photographed reference 62855 motor label, 14.2 A in one specimen. Standalone catalog capacitor and cord conflict; sleeve-bearing oil distinction. Actual plate and qualified service required. | HMS-CP-004 |
| HMS-R010 | Electrical modernization | CP-006; no automatic-restart protection established for original key switch; qualified control screening only. | HMS-CP-004 |
| HMS-R011 | Lubrication and tribology | CP-008; [machine lubricant register](../../series/craftsman-113241680/LUBRICANTS.csv); exact factory oil/grease distinction confirmed; no modern grease fully qualified. | HMS-CP-005 |
| HMS-R012 | Precision alignment | [CP-007](cp-007-guard-fence-blade-dust.md), [CP-009](cp-009-metrology-fixture-readiness.md); proposed reference and measurement order, no actual measurements or numeric release limits. | HMS-CP-006 |
| HMS-R013 | Metrology and uncertainty | CP-009 synthetic worked example and blank intake; actual instrument/uncertainty evidence pending. | HMS-CP-006 |
| HMS-R014 | Corrosion removal | CP-008 conservative surface assessment; condition, hazard characterization and process validation pending. | HMS-CP-005 |
| HMS-R015 | Paint and finish restoration | CP-008, coating identification/hazard/compatibility not verified; no code or selection. | HMS-CP-005 |
| HMS-R016 | Fence restoration and replacement | CP-007, original mechanism plus conditional modern interface; no fit established. | HMS-CP-003 |
| HMS-R017 | Guarding and kickback prevention | CP-007, original parts and workplace benchmark; missing/damage status, actual coverage/clearance and functions unknown. | HMS-CP-004 |
| HMS-R018 | Dust collection | CP-007, NIOSH and OSHA evidence, duct example; actual airflow, capture, temperature and interference unresolved. | HMS-CP-004 |
| HMS-R019 | Blade selection | CP-007, two catalog examples and kerf-versus-spreader comparison; no blade approved. | HMS-CP-004 |
| HMS-R020 | Jigs and fixtures | CP-009, measurement and compatibility matrix; no dimensions or fabrication release. | HMS-CP-006 |
| HMS-R021 | Replacement part fabrication | CP-004/005/008; no material, tolerances, strength or validation sufficient for fabrication. | HMS-CP-005 |
| HMS-R022 | Preventive maintenance | CP-008 service record and conditional checks; schedule beyond factory guidance unverified, as-found service baseline pending. | HMS-CP-005 |
| HMS-R023 | Copyright and publication compliance | [CP-010](cp-010-provenance-runtime-release-audit.md), no copied manual scan content in new work; [CP-015 local draft build](cp-015-draft-publishing-validation.md) verified Unicode fonts and visually inspected all 32 draft PDF pages; release/artifact license audit pending. | HMS-CP-007 |
| HMS-R024 | Provenance database implementation | CP-010 runtime proof: nine schema files applied in WASM PostgreSQL, all seed placeholders failed; tested integrity gaps. Native/AGE/migration/CI and decisions remain open. | HMS-CP-007 |
| HMS-R025 | Independent technical verification | CP-006–012 source images, calculations and runtime dataset/artifact checks documented; no specimen validation. First-pass drafts integrated across all five existing volume directories: [restoration](../../series/craftsman-113241680/manuscript/volume-01-restoration/index.md), [calibration](../../series/craftsman-113241680/manuscript/volume-02-calibration/index.md), [fixtures](../../series/craftsman-113241680/manuscript/volume-03-fixtures/index.md), [modernization](../../series/craftsman-113241680/manuscript/volume-04-modernization/index.md), [engineering reference](../../series/craftsman-113241680/manuscript/volume-05-engineering-reference/index.md). CP-015 verified local PDF/HTML/EPUB draft builds; no publication release. | HMS-CP-008 |

## Dependencies by action
**Independent research still possible:** targeted history/OEM archival-source access if obtainable; source/claim catalog expansion and remaining part image comparison; provenance implementation and publishing tests consistent with ADRs, draft manuscript further evidence-backed completeness review, printable form and CI validation; non-fabrication diagrams/measurement templates. No release until cross-references, rights and technical assertions pass review. Do not repeat earlier completed searches unless new evidence warrants it.

**Physical observation:** accurate model and motor plates, complete as-found upper/underside configuration, guard and fence condition, measured table/slots/insert and drive interfaces. Obtain internal markings or electrical/structural evidence during qualified service rather than disassembling only for the register. No owner response assumed; defer actual selection and dimensioned CAD.

**Decision gates after evidence:** no unresolved changes to historical volume/repository organization without owner decision (decision-reconciliation.md); no purchases, scope expansion, fabrication or operation authorized by merged research. Need explicit material, component, safety, build and commissioning dispositions.

## Gate status
HMS-CP-001 reconciliation audit authored and merged; baseline preserved but unresolved decisions remain. HMS-CP-002–006 have materially advanced documentary evidence (CP-002–009, CP-011–014); further independent and physical evidence remains. HMS-CP-007 has runtime audit and tested local draft builder; database, printables and release CI implementation outstanding; HMS-CP-008 release remains blocked. There is no defensible overall completion percentage.
