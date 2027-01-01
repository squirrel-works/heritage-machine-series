# Database

This directory contains the canonical PostgreSQL schema, migrations, seeds, tests, and diagrams for the provenance and knowledge graph system.

## Research migration testing

The baseline 001–009 schema is preserved. Apply research candidates in numeric order in a disposable or reviewed copy only; migrations 012 and 013 must be separate committed transactions. Never apply to actual data until native database/AGE compatibility, legacy inventory, role and migration/backup review and owner authorization.

- [010](migrations/010_integrity_floor.sql): [CP-016](../docs/research/cp-016-provenance-integrity-floor.md), integrity floor (33 disposable checks).
- [011](migrations/011_typed_endpoints.sql): [CP-017](../docs/research/cp-017-typed-provenance-endpoints.md), typed reference integrity via derived key registry (30 checks).
- [012](migrations/012_adr0009_enum_extensions.sql) and [013](migrations/013_machine_instrument_projection.sql): [CP-020](../docs/research/cp-020-machine-instrument-projection.md), machine/instrument links, evidence-field blockers and live relational projection/reconciliation (38 checks). No actual native PostgreSQL/AGE or production qualification.
- [014](migrations/014_nonspace_provenance.sql): [CP-022](../docs/research/cp-022-adversarial-verification.md), bounded nonblank-field correction candidate (16 disposable checks, including dirty-copy rollback). Does not decide global versus typed UUID identity, retention, revision or release policy. Historical [observational counterexample audit](../scripts/audit-provenance-adversarial.mjs) intentionally applies only 001–013 and demonstrates seven limitations; run separately, not as acceptance proof.

Run from the root of an isolated repository copy with Node.js and a locally installed, pinned PGlite dependency:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run check:provenance
```

These runners create disposable instances; do not point them at a real database. CP-010's historical baseline audit is observational, not an acceptance test. Its original seed failures were recorded before CP-020; the unchanged audit runner observes the current seed files if run on current main. Use the CP-010 source revision for historical reproduction.

Seed files are valid, rerunnable SQL assertions/no-op: evidence and relationship enums are already defined by schema/migration, and no license assignments or stable license IDs are fabricated. The project-level license declarations are distinct from permission for any individual asset or source.

The live relational graph export is intentionally not an editable graph. Legacy `graph_nodes`/`graph_edges` are preserved and their comparison is diagnostic; no loader or Apache AGE deployment is authorized.
