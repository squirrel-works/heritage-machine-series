# CP-003 | Craftsman 113.241680 service parts

## Purpose and scope

Identify parts by assembly and callout before sourcing. These are service listings, not quantities, measurements of Tim's saw or a purchase list. No substitute has been approved.

## Inventory

[Parts](../../series/craftsman-113241680/PARTS_DATABASE.csv) contains 193 entries for 164 distinct identifiers. [Hardware](../../series/craftsman-113241680/FASTENERS.csv) filters hardware=yes, including spacers, keys and retainers. Its 97 rows cover 74 identifiers. Counts include repeated references, complete assemblies and packs.

Use figure + callout + part_number as the key. Import identifiers and sizes as text. Dimensions are nominal inches. The figure_assembly column identifies the group, not necessarily the immediate parent. Blank means no group number assigned here. The listed_included_keys field records local key references separated by +, including disputed ones. A blank does not establish exclusion.

| Figure | Group | Entries |
|---|---|---:|
|1|Saw and drive mounting|56|
|2|Table, arbor and adjustment|52|
|3|Fence|18|
|4|Miter gauge|15|
|5|Switch|7|
|6|Guard|13|
|7|Stand|13|
|8|Extension|13|
|9|Motor|6|

## Sourcing findings

Sears reports discontinued production and no listed substitute for the [flex shaft 62884](https://www.searspartsdirect.com/model/675oah43fc-000247), [arbor 62897](https://www.searspartsdirect.com/model/675oah43fc-000247?page=6), [motor 62855, coupling 62867 and insert 62873](https://www.searspartsdirect.com/model/675oah43fc-000247?page=7). Search by number as catalog pagination varies. This sample does not establish availability elsewhere.

Prioritize documenting the installed drive before ordering. Trace motor 62855 through coupling 62867 and key 803744-1 to shaft 62884 and arbor 62897. Record interface profiles, engagement lengths and retention details independently at both ends. Bearing 3509 needs markings, bore, OD, width and closure verification. The catalog number alone cannot establish fit. No donor model or fabrication dimensions established.

## Discrepancies requiring source image or specimen checks

- STD551031 varies across figures 1:28, 2:22, 3:3, 4:3, 7:10 and 8:10. Preserve each washer size separately.
- STD523110 reads 1 inch long at 1:12 and 7/8 at 2:1. STD541031 appears as jam and ordinary hex nuts. The 5/6-18 reading at 8:9 is suspect. Do not order from that reading.
- Figure 1 reverses the switch and guard figure pointers. Group by matching assembly numbers. Figure 6 transcription places 1 beside both the assembly and push nut. Reserve 1 for 60297 and label 62894 as assembly.
- Figure 1 key 18 includes itself in the transcription. Key 26 references 24 despite the adjacent scale at 25. Neither inclusion should drive an automatic parts explosion.
- Figure 9 jumps from 5 to 7. No invented key 6. Verify the model headings on pages 47 and 50 against the original scan before resolving prior OCR concerns.

## References and decisions

[SRC-000001, manual 62868, SP4768-3, November 1985, pp. 43–51](https://manuals.plus/m/790236c8b1ce546daf45f292a3468b2a53f689bcb4f98fa5065f405696b2988e.pdf#page=43). Derived from searchable text with original short labels. Scan comparison remains open. SRC-000002 is the Sears model catalog linked above. Catalog status checked December 31, 2026.

HMS-RP-0001 requires traceability and original work. No new architecture decision or engineering release.

## Revision history

2026-12-31 — Initial research inventory and discrepancy register.
