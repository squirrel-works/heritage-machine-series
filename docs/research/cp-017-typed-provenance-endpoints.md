# CP-017 — typed endpoint integrity

2027-01-01 UTC. Baseline `f0f462a473c2dea1a21469c43d6565c034b9fce4`, after CP-016. Formal HMS-CP-007 candidate research migration only. Preserve original schema scripts 001–009 and CP-010 audit.

[Migration 011](../../database/migrations/011_typed_endpoints.sql) backfills a derived `provenance_identity` registry of keys only for the ten baseline `object_kind` categories. Canonical object rows remain authoritative. Table locks, derived-key triggers and typed composite foreign keys make relationships (both ends), revisions, events and graph nodes reference an existing object of the stated kind. No fake endpoint, orphan repair or history deletion. The insert/delete hooks synchronize keys, UUID updates and object-table truncation are refused. Deletion of an unreferenced row remains possible; non-recycling, retention, complete immutable revision policy and role separation remain open. Read-only reconciliation view reports missing/extra keys; application writer does not receive direct registry rights. Security-definer synchronization uses a pinned catalog search path and fully qualified table/type references; actual owner/role and native concurrency review still required.

## Actual test

Disposable PGlite 0.6.4 (PostgreSQL 19.0 WASM), extensions pgcrypto/citext, original 001–009 then migration 010, then 011. No real database accessed, no physical data. Native PostgreSQL server/container host absent. Run `node scripts/test-typed-endpoints.mjs` in disposable checkout with pinned dependency installed without scripts. **30 checks passed**:

- Existing four canonical keys and valid relationship preserved; registry parity checked.
- Dangling relationship from/to, wrong type with valid UUID, dangling revision, event and graph node rejected (23503).
- Prevented deletion of referenced claim/revision, revision UUID rewrite and truncate bypass. New keys synchronized, unreferenced deletion reflected.
- Valid deferred transaction committed; bad deferred transaction rejected at commit and left no dangling row. Verified key parity after operations.
- Synthetic least-privilege role could insert a source via trigger but direct registry INSERT and DELETE were refused (42501); parity remained exact.
- Four independent dirty-copy migrations (legacy dangling relationship, revision, event, node) each failed with 23503 and rolled back without altering row counts or leaving a registry table.

No native multi-session/race validation or Apache AGE execution performed; PostgreSQL FKs provide a database-enforced primitive rather than relying on application-side existence checks. No privileged-user tamper resistance established. The derived registry contains only kind and UUID; it does not duplicate object properties.

## Remaining

ADR-0009 machines/instruments and their relationships/columns remain absent from the original model; extend incrementally rather than create competing canonical objects. The present ten kinds exclude machine/instrument/calibration. Relationship semantics, full AGE projection rebuild/parity, stable identities after deletion, claim/chapter/measurement source requirements and audit policy require further work. Native PostgreSQL/AGE version-specific installation, concurrency, grant review, data inventory, migration/backup rehearsal and release CI still open. Owner authorization needed prior to deploying against actual data.
