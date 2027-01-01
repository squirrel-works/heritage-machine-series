# CP-019 — complete factory parts-table identity audit

2027-01-01 UTC. Baseline `03657c43a832c146ead92f7dfdb984279bf115b2`. Formal HMS-CP-002/003. No material, quantity, procurement, interchange, fabrication or equipment-condition qualification.

Retrieved the 52-page direct publisher [Sears SP4768-3, 11/85](https://c.searspartsdirect.com/doc/1107286L) (6,830,058 bytes). Inspected printed pages 43, 45 and 46–51 as rendered images, including all rows and unnumbered entries of Figs. 1–9. Model identifier is 113.241680. This extends the 104 paired positions checked in CP-011. Independently read identifier sequences and numbered/unnumbered key order from page images, and compared to the [machine parts ledger](../../series/craftsman-113241680/PARTS_DATABASE.csv) in order. See [CP-019 crosswalk](cp-019-visual-part-identity.csv), unique by figure, callout and part ID. All 193 identity rows match exact ledger strings and printed page/key; 164 distinct IDs.

| Figure | Printed page | Listed entries (including assemblies/unshown) | Identity matches |
|---:|---:|---:|---:|
| 1 | 43 | 56 | 56 |
| 2 | 45 | 52 | 52 |
| 3 | 46 | 18 | 18 |
| 4 | 47 | 15 | 15 |
| 5 | 48 | 7 | 7 |
| 6 | 49 | 13 | 13 |
| 7 | 50 | 13 | 13 |
| 8 | 50 | 13 | 13 |
| 9 | 51 | 6 | 6 |
| **Total** | | **193** | **193** |

This verifies identifiers, not part numbers' current validity, description equivalence, materials, quantities, or as-installed configuration. The ledger intentionally uses paraphrased functions and a broader hardware classification than the manual's original asterisks. The crosswalk separately marks the **53 asterisk-marked source rows**; these are the historical source's local standard-hardware designations, not present availability, a modern standard equivalence, approved fit or purchase list. The Fig. 2 blade carries a stock dagger; the assembly marks on Figs. 4 and 8 are retained as printed without assigning an unsupported inventory status. Fig. 5 explicitly excludes key 3 (switch key). Repeated illustration arrows do not add distinct part identities or establish procurement quantities.

## Conflicts and interpretation holds

- Fig. 1: key 1 (guard) points to Fig. 5 instead of actual Fig. 6; key 27 (outlet) points to Fig. 6 instead of actual Fig. 5. Fig. 1 key 18 specifies keys 16 and 18 as included, a self-reference. Key 26 includes key 24 as printed; no reconstruction of its membership.
- Fig. 1 key 6 set screw length is 1 in in the table versus 7/8 in in p. 24 assembly instructions (CP-007). STD523110 is 1 in at Fig. 1 key 12 and 7/8 in at Fig. 2 key 1. STD541031 is a jam nut at Fig. 1 key 15, a hex nut in the legs table, and printed as 5/6-18 in Fig. 8 key 9. No silent correction.
- STD551031 dimensions differ: Fig. 1 key 28 is 21/64 × 5/8 × 1/16; Fig. 2 key 22 is .380 × 47/64 × 3/32; Fig. 3 key 3 provides 21/64 ID; Fig. 4 key 3 gives 21/64 × 1 × 1/16; Fig. 7 key 10 gives 11/32 × 11/16 × 1/16; Fig. 8 key 10 gives 11/32 ID. Do not collapse these into a single specified washer.
- Fig. 2 keys 8, 27, 43 use the same STD601103 and 10-32 × 3/8 size; descriptions differ as to head wording or type T. Source variants remain separate records. No screw specification inferred beyond printed fields.
- Fig. 6 has assembly ID 62894 unnumbered and 12 keys. Fig. 9 has 1–5 and 7 only; no missing key 6 invented. Motor capacitor 37588 and cord 64258 remain inconsistent with standalone service catalog CP-006.
- No full count or material survey inferred from exploded artwork; preserve actual geometry, measurement and qualified safety holds.

The prior 17 machine-ledger flags and all parts records are unchanged. The crosswalk adds audit notes including the previously documented new key-6 conflict rather than silently rewriting the baseline. No protected source illustrations, page images, raw scan or complete verbatim text committed.
