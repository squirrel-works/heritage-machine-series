-- CP-016: candidate baseline integrity floor. Apply only to a reviewed copy.
-- 001-009 are preserved verbatim; this transaction must fail, not repair legacy defects.
BEGIN;
ALTER TABLE claims ADD CONSTRAINT claims_status_floor_chk
  CHECK (status IN ('unverified','proposed','verified','conflicted','deprecated'));
ALTER TABLE claims ALTER COLUMN status SET DEFAULT 'proposed';

ALTER TABLE measurements ADD COLUMN status TEXT NOT NULL DEFAULT 'provisional';
ALTER TABLE measurements ADD CONSTRAINT measurement_status_floor_chk
  CHECK (status IN ('provisional','verified','superseded'));
ALTER TABLE measurements ADD CONSTRAINT measurement_uncertainty_floor_chk
  CHECK (uncertainty IS NULL OR (uncertainty >= 0 AND uncertainty < 'Infinity'::numeric));
ALTER TABLE measurements ADD CONSTRAINT measurement_value_finite_chk
  CHECK (value IS NULL OR (value > '-Infinity'::numeric AND value < 'Infinity'::numeric));
ALTER TABLE measurements ADD CONSTRAINT measurement_verified_fields_chk
  CHECK (status <> 'verified' OR (
    value IS NOT NULL AND units IS NOT NULL AND btrim(units) <> '' AND
    uncertainty IS NOT NULL AND calibration_id IS NOT NULL AND
    measured_at IS NOT NULL AND isfinite(measured_at) AND contributor_id IS NOT NULL
  ));
ALTER TABLE calibrations ADD CONSTRAINT calibration_interval_floor_chk
  CHECK (isfinite(calibrated_at) AND (expires_at IS NULL OR
    (isfinite(expires_at) AND expires_at >= calibrated_at)));

-- This view identifies review needs, not approval. NULL expiry is unknown.
CREATE VIEW v_measurement_release_blockers AS
SELECT m.measurement_id, m.canonical_id,
       array_remove(ARRAY[
         CASE WHEN m.status <> 'verified' THEN 'not_verified' END,
         CASE WHEN m.value IS NULL THEN 'missing_value' END,
         CASE WHEN m.units IS NULL OR btrim(m.units) = '' THEN 'missing_units' END,
         CASE WHEN m.uncertainty IS NULL THEN 'missing_uncertainty' END,
         CASE WHEN m.contributor_id IS NULL THEN 'missing_contributor' END,
         CASE WHEN m.evidence_level IS NULL THEN 'missing_evidence_level' END,
         CASE WHEN m.measured_at IS NULL OR NOT isfinite(m.measured_at) THEN 'missing_or_nonfinite_measurement_time' END,
         CASE WHEN c.calibration_id IS NULL THEN 'missing_calibration' END,
         CASE WHEN c.calibration_id IS NOT NULL AND c.expires_at IS NULL THEN 'unknown_calibration_expiry' END,
         CASE WHEN m.measured_at < c.calibrated_at THEN 'measurement_before_calibration' END,
         CASE WHEN m.measured_at > c.expires_at THEN 'measurement_after_calibration_expiry' END
       ]::text[], NULL) AS blockers
FROM measurements m LEFT JOIN calibrations c USING(calibration_id);

-- Duplicate projections are a defect; do not silently discard them.
ALTER TABLE graph_nodes ADD CONSTRAINT graph_node_object_unique UNIQUE(object_kind,object_uuid);

-- Keep existing events and original hashes exactly as they were.
ALTER TABLE events ADD COLUMN hash_scheme TEXT NOT NULL DEFAULT 'legacy-v0';
ALTER TABLE events ALTER COLUMN hash_scheme SET DEFAULT 'pg-jsonb-array-sha256-v1';
ALTER TABLE events ADD CONSTRAINT event_hash_scheme_chk
  CHECK (hash_scheme IN ('legacy-v0','pg-jsonb-array-sha256-v1'));

-- Ordered JSONB array avoids ambiguous concatenation; timestamp is UTC epoch seconds.
-- This scheme is versioned for PostgreSQL JSONB text serialization, not
-- a cross-platform signature or tamper-proof proof. Signature is not hashed.
CREATE FUNCTION event_payload_digest_v1(
  eid uuid, happened timestamptz, actor uuid, kind object_kind, object_id uuid,
  act text, before_value jsonb, after_value jsonb, why text, meta jsonb
) RETURNS text LANGUAGE sql STABLE AS $$
  SELECT encode(digest(convert_to(jsonb_build_array(
    'pg-jsonb-array-sha256-v1', eid::text,
    extract(epoch FROM happened),
    actor::text,kind::text,object_id::text,act,before_value,after_value,why,meta
  )::text,'UTF8'),'sha256'),'hex')
$$;

CREATE FUNCTION set_event_hash_v1() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NOT isfinite(NEW.happened_at) THEN
    RAISE EXCEPTION 'event timestamp must be finite' USING ERRCODE='23514';
  END IF;
  NEW.hash_scheme := 'pg-jsonb-array-sha256-v1';
  NEW.event_hash := event_payload_digest_v1(
    NEW.event_id,NEW.happened_at,NEW.actor_id,NEW.object_kind,NEW.object_uuid,
    NEW.action,NEW.old_value,NEW.new_value,NEW.reason,NEW.metadata);
  RETURN NEW;
END
$$;
DROP TRIGGER trg_events_hash ON events;
CREATE TRIGGER trg_events_hash_v1 BEFORE INSERT ON events
  FOR EACH ROW EXECUTE FUNCTION set_event_hash_v1();

CREATE FUNCTION deny_event_mutation() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'events are append-only; record a new event instead'
    USING ERRCODE='55000';
END
$$;
CREATE TRIGGER trg_events_no_mutation BEFORE UPDATE OR DELETE ON events
  FOR EACH STATEMENT EXECUTE FUNCTION deny_event_mutation();
CREATE TRIGGER trg_events_no_truncate BEFORE TRUNCATE ON events
  FOR EACH STATEMENT EXECUTE FUNCTION deny_event_mutation();

CREATE VIEW v_event_integrity AS
SELECT event_id, hash_scheme, CASE
  WHEN hash_scheme='legacy-v0' THEN 'legacy_partial_digest_not_verified'
  WHEN event_hash IS NOT NULL AND event_hash=event_payload_digest_v1(
    event_id,happened_at,actor_id,object_kind,object_uuid,action,old_value,
    new_value,reason,metadata) THEN 'digest_matches'
  ELSE 'digest_mismatch'
END AS digest_status
FROM events;

-- Protect known identity and creation times without assigning fake historical
-- update times. NULL updated_at means the pre-migration update time is unknown.
CREATE FUNCTION protect_identity_and_touch() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF NEW.created_at IS DISTINCT FROM OLD.created_at
    OR NEW.canonical_id IS DISTINCT FROM OLD.canonical_id
    OR (to_jsonb(NEW)->>TG_ARGV[0]) IS DISTINCT FROM (to_jsonb(OLD)->>TG_ARGV[0]) THEN
    RAISE EXCEPTION 'identity and creation timestamp cannot be rewritten'
      USING ERRCODE='55000';
  END IF;
  NEW.updated_at := clock_timestamp();
  RETURN NEW;
END
$$;
DO $$
DECLARE rec RECORD;
BEGIN
  FOR rec IN SELECT * FROM (VALUES
    ('contributors','contributor_id'),('licenses','license_id'),('sources','source_id'),
    ('assets','asset_id'),('calibrations','calibration_id'),('measurements','measurement_id'),
    ('chapters','chapter_id'),('claims','claim_id'),('procedures','procedure_id')
  ) AS x(table_name,id_col)
  LOOP
    EXECUTE format('ALTER TABLE %I ADD COLUMN updated_at timestamptz', rec.table_name);
    EXECUTE format('ALTER TABLE %I ALTER COLUMN updated_at SET DEFAULT now()', rec.table_name);
    EXECUTE format('DROP TRIGGER IF EXISTS %I ON %I', 'trg_'||rec.table_name||'_touch',rec.table_name);
    EXECUTE format('CREATE TRIGGER %I BEFORE UPDATE ON %I FOR EACH ROW EXECUTE FUNCTION protect_identity_and_touch(%L)',
      'trg_'||rec.table_name||'_identity_touch',rec.table_name,rec.id_col);
  END LOOP;
END
$$;
COMMIT;
