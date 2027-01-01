# Database

This directory contains the canonical PostgreSQL schema, migrations, seeds, tests, and diagrams for the provenance and knowledge graph system.

## Research migration testing

The baseline 001–009 schema is preserved. [Migration 010](migrations/010_integrity_floor.sql) is an additive research candidate; [CP-016](../docs/research/cp-016-provenance-integrity-floor.md) documents the disposable tests and open deployment gates. Do not apply to any actual data until native database/AGE compatibility, legacy inventory, role and migration/backup review and owner authorization. Existing seed scripts are still placeholders. The CP-010 observational audit intentionally uses baseline only.

[Migration 011](migrations/011_typed_endpoints.sql) follows 010, adding typed reference integrity via a derived key registry. See [CP-017](../docs/research/cp-017-typed-provenance-endpoints.md) and the disposable test. No native/AGE or production qualification.
