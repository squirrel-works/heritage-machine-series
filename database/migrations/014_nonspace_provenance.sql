-- CP-022 bounded candidate: strengthen existing nonblank meaning for ordinary whitespace.
-- Do not normalize, invent identifiers or repair legacy records. Reject dirty data.
-- POSIX space class: exact behavior for Unicode locales remains native-target review.
BEGIN;
DO $$
DECLARE r record;
BEGIN
 FOR r IN SELECT * FROM (VALUES ('contributors'),('licenses'),('sources'),('assets'),('calibrations'),('measurements'),('chapters'),('claims'),('procedures'),('machines'),('instruments')) AS t(name)
 LOOP
   EXECUTE format('ALTER TABLE public.%I ADD CONSTRAINT %I CHECK (canonical_id ~ %L)',r.name,r.name||'_nonspace_id_chk','[^[:space:]]');
 END LOOP;
END $$;
ALTER TABLE machines ADD CONSTRAINT machines_nonspace_manufacturer_chk CHECK (manufacturer ~ '[^[:space:]]'), ADD CONSTRAINT machines_nonspace_model_chk CHECK (model_number ~ '[^[:space:]]');
ALTER TABLE instruments ADD CONSTRAINT instruments_nonspace_type_chk CHECK (instrument_type ~ '[^[:space:]]');
ALTER TABLE measurements ADD CONSTRAINT measurements_verified_nonspace_units_chk CHECK (status <> 'verified' OR (units IS NOT NULL AND units ~ '[^[:space:]]'));
-- Blank quantity may remain provisional/unassigned; flag instead of assigning it.
CREATE OR REPLACE VIEW v_measurement_release_blockers AS
SELECT m.measurement_id,m.canonical_id,
       array_remove(ARRAY[
         CASE WHEN m.status <> 'verified' THEN 'not_verified' END,
         CASE WHEN m.value IS NULL THEN 'missing_value' END,
         CASE WHEN m.units IS NULL OR m.units !~ '[^[:space:]]' THEN 'missing_units' END,
         CASE WHEN m.uncertainty IS NULL THEN 'missing_uncertainty' END,
         CASE WHEN m.contributor_id IS NULL THEN 'missing_contributor' END,
         CASE WHEN m.evidence_level IS NULL THEN 'missing_evidence_level' END,
         CASE WHEN m.measured_at IS NULL OR NOT isfinite(m.measured_at) THEN 'missing_or_nonfinite_measurement_time' END,
         CASE WHEN c.calibration_id IS NULL THEN 'missing_calibration' END,
         CASE WHEN c.calibration_id IS NOT NULL AND c.expires_at IS NULL THEN 'unknown_calibration_expiry' END,
         CASE WHEN m.measured_at < c.calibrated_at THEN 'measurement_before_calibration' END,
         CASE WHEN m.measured_at > c.expires_at THEN 'measurement_after_calibration_expiry' END,
         CASE WHEN m.machine_id IS NULL THEN 'missing_machine' END,
         CASE WHEN m.quantity IS NULL OR m.quantity !~ '[^[:space:]]' THEN 'missing_quantity' END,
         CASE WHEN m.instrument_id IS NULL THEN 'missing_instrument' END,
         CASE WHEN c.calibration_id IS NOT NULL AND c.instrument_id IS NULL THEN 'calibration_instrument_unassigned' END,
         CASE WHEN m.instrument_id IS NOT NULL AND c.instrument_id IS NOT NULL AND m.instrument_id <> c.instrument_id THEN 'calibration_instrument_mismatch' END,
         CASE WHEN a.machine_id IS NOT NULL AND m.machine_id IS NOT NULL AND a.machine_id <> m.machine_id THEN 'asset_machine_mismatch' END,
         CASE WHEN p.machine_id IS NOT NULL AND m.machine_id IS NOT NULL AND p.machine_id <> m.machine_id THEN 'procedure_machine_mismatch' END
       ]::text[],NULL) AS blockers
FROM measurements m LEFT JOIN calibrations c USING(calibration_id)
LEFT JOIN assets a ON a.asset_id=m.asset_id
LEFT JOIN procedures p ON p.procedure_id=m.procedure_id;
COMMIT;

