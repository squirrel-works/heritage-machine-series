# CP-016 — transactional provenance integrity floor

2027-01-01 UTC. Baseline `1ce9ade025df0ef37c149bb8ec740652d24e92b9`. Formal HMS-CP-007; not a production migration or a release decision.

[Candidate migration 010](../../database/migrations/010_integrity_floor.sql) retains original 001–009 unchanged, including historical CP-010 baseline behavior. It is separate, transactional, and deliberately refuses invalid legacy records. No actual owner database, source data, credentials or native instance was accessed. No PostgreSQL/AGE architecture replacement.

## Changes and limitations

| Baseline issue | Implemented floor | Remaining boundary |
|---|---|---|
| Arbitrary claim status | ADR-0009's four statuses plus retained legacy `unverified`; new default `proposed` | Existing `unverified` not renamed; numeric confidence scale is not specified in ADR/template and remains unresolved |
| Negative/null measurement fields | Finite value and nonnegative finite uncertainty when present; provisional/verified/superseded explicitly separate; verified requires value, units, uncertainty, contributor, calibration and finite date | Nulls preserved in provisional data; measurement evidence/scope and calibration timing remain release-review concerns |
| Calibration validity | Valid chronological interval; derived measurement blocker view checks date, missing expiry, evidence and fields | Empty array means no listed floor blockers, NOT physical measurement acceptance or full instrument traceability; equality at expiry remains a policy question |
| Duplicate graph identity | Unique `(object_kind,object_uuid)` per node | Actual AGE projection/rebuild, synchronization, endpoint validity still open |
| Mutable/partial event digest | Preserve existing event values/hashes and label legacy-v0, new ordered JSONB-array SHA-256 scheme with UTC epoch timestamp; version label and verification view; reject ordinary update/delete/truncate | Not cryptographic authentication, signed history, trusted time or owner/superuser tamper resistance. Signature field excluded to avoid signing its own digest; append-only events require further role policy and backup |
| Mutated creation time | Reject creation timestamp, canonical ID and UUID edits on nine existing canonical-ID tables; record new update time on updates; leave pre-migration update timestamp NULL rather than infer history | No assurance of non-reuse after deletion, append-only revision payloads or lifetime retention; later application role controls needed |

New event digest covers event ID, timestamp, actor, kind, object UUID, action, old/new payload, reason and metadata as the defined serialized array; independent Node SHA-256 recomputation tested. JSONB serialization is explicitly versioned for this scheme; cross-version/native/cross-language canonicalization and signature verification still need assessment. Source records are not proven true merely because a digest matches.

## Verification actually performed

Native PostgreSQL server tools and Docker absent in the test environment. Disposable PGlite **0.6.4, PostgreSQL 19.0 WASM**, pgcrypto/citext. Actual original schema files read from verified baseline; no production DB. Install pinned dependency with scripts disabled in an isolated copy and run `node scripts/test-integrity-floor.mjs` from root. [Test source](../../scripts/test-integrity-floor.mjs) constructs a fresh in-memory database, not a connection string, and inserts only synthetic data.

**33 checks passed**: legacy payload/hash unchanged, status/unknown historical time preserved, new defaults, invalid statuses, negative/NaN/infinite numeric fields, incomplete verified record rejection, provisional and calibration blocker visibility, valid synthetic measurement control, reversed calibration rejection, duplicate graph node rejection, immutable IDs/created-at, current timestamp, distinct complete event digests, independent recomputation and payload-change sensitivity, timezone independence, append-only protections. Three separate dirty baseline copies (negative uncertainty, invalid claim status, duplicate graph node) rejected migration with expected 23514/23505 and were rolled back; original row counts and absence of migration column verified after failure. No row silently corrected or deleted. These are WASM behavior screens, not native PostgreSQL parity or concurrency tests.

## Further work

Typed relationship/revision/event/graph endpoints (including deletion races), machine/instrument identities and relationships under ADR-0009, precise confidence semantics, reference and license seed policy, native PostgreSQL/AGE migrations and role enforcement, immutable revisions and backup/audit policy, CI and release gates remain unresolved. Existing source/provenance identifiers have not been reassigned. Before any actual deployment, inspect a backup/clone, inventory and disposition legacy data, independently verify migration and rollback on exact native PostgreSQL/AGE target, review permission separation, concurrency, backup/restore, and obtain owner authorization.
