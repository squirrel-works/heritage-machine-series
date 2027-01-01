-- CP-020: candidate ADR-0009 identity and relational projection.
-- Preserve existing identifiers, observations and legacy projection tables.
-- No rows inferred from names or populated from specimen guesses.
BEGIN;
CREATE TABLE machines (
  machine_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_id text UNIQUE NOT NULL CHECK (btrim(canonical_id) <> ''),
  manufacturer text NOT NULL CHECK (btrim(manufacturer) <> ''),
  model_number text NOT NULL CHECK (btrim(model_number) <> ''),
  description text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
CREATE TABLE instruments (
  instrument_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  canonical_id text UNIQUE NOT NULL CHECK (btrim(canonical_id) <> ''),
  instrument_type text NOT NULL CHECK (btrim(instrument_type) <> ''),
  manufacturer text,
  model text,
  serial_number text,
  notes text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    ('machines','machine','machine_id'),('instruments','instrument','instrument_id')
  ) AS x(table_name,kind_name,id_col)
  LOOP
    EXECUTE format('CREATE TRIGGER trg_registered_key_sync AFTER INSERT OR DELETE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.sync_provenance_identity(%L,%L)',r.table_name,r.kind_name,r.id_col);
    EXECUTE format('CREATE TRIGGER trg_identity_touch BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.protect_identity_and_touch(%L)',r.table_name,r.id_col);
    EXECUTE format('CREATE TRIGGER trg_registered_no_truncate BEFORE TRUNCATE ON public.%I FOR EACH STATEMENT EXECUTE FUNCTION public.deny_registered_truncate()',r.table_name);
  END LOOP;
END
$$;

-- Existing rows remain unassigned until evidence supports the association.
ALTER TABLE assets ADD COLUMN machine_id uuid REFERENCES machines(machine_id);
ALTER TABLE chapters ADD COLUMN machine_id uuid REFERENCES machines(machine_id);
ALTER TABLE claims ADD COLUMN machine_id uuid REFERENCES machines(machine_id),
  ADD COLUMN chapter_id uuid REFERENCES chapters(chapter_id),
  ADD COLUMN contributor_id uuid REFERENCES contributors(contributor_id);
ALTER TABLE procedures ADD COLUMN machine_id uuid REFERENCES machines(machine_id),
  ADD COLUMN chapter_id uuid REFERENCES chapters(chapter_id);
ALTER TABLE calibrations ADD COLUMN instrument_id uuid REFERENCES instruments(instrument_id);
ALTER TABLE measurements ADD COLUMN machine_id uuid REFERENCES machines(machine_id),
  ADD COLUMN instrument_id uuid REFERENCES instruments(instrument_id),
  ADD COLUMN asset_id uuid REFERENCES assets(asset_id),
  ADD COLUMN procedure_id uuid REFERENCES procedures(procedure_id),
  ADD COLUMN quantity text;
ALTER TABLE relationships ADD COLUMN source_id uuid REFERENCES sources(source_id);

CREATE INDEX assets_machine_id_idx ON assets(machine_id);
CREATE INDEX chapters_machine_id_idx ON chapters(machine_id);
CREATE INDEX claims_machine_id_idx ON claims(machine_id);
CREATE INDEX claims_chapter_id_idx ON claims(chapter_id);
CREATE INDEX claims_contributor_id_idx ON claims(contributor_id);
CREATE INDEX procedures_machine_id_idx ON procedures(machine_id);
CREATE INDEX procedures_chapter_id_idx ON procedures(chapter_id);
CREATE INDEX calibrations_instrument_id_idx ON calibrations(instrument_id);
CREATE INDEX measurements_machine_id_idx ON measurements(machine_id);
CREATE INDEX measurements_instrument_id_idx ON measurements(instrument_id);
CREATE INDEX measurements_asset_id_idx ON measurements(asset_id);
CREATE INDEX measurements_procedure_id_idx ON measurements(procedure_id);
CREATE INDEX relationships_source_id_idx ON relationships(source_id);

CREATE OR REPLACE VIEW v_provenance_identity_mismatch AS
WITH canonical_keys(kind,object_uuid) AS (
  SELECT 'contributor'::object_kind,contributor_id FROM contributors
  UNION ALL SELECT 'license'::object_kind,license_id FROM licenses
  UNION ALL SELECT 'source'::object_kind,source_id FROM sources
  UNION ALL SELECT 'asset'::object_kind,asset_id FROM assets
  UNION ALL SELECT 'measurement'::object_kind,measurement_id FROM measurements
  UNION ALL SELECT 'procedure'::object_kind,procedure_id FROM procedures
  UNION ALL SELECT 'chapter'::object_kind,chapter_id FROM chapters
  UNION ALL SELECT 'claim'::object_kind,claim_id FROM claims
  UNION ALL SELECT 'revision'::object_kind,revision_id FROM revisions
  UNION ALL SELECT 'event'::object_kind,event_id FROM events
  UNION ALL SELECT 'machine'::object_kind,machine_id FROM machines
  UNION ALL SELECT 'instrument'::object_kind,instrument_id FROM instruments
)
SELECT 'missing'::text AS mismatch,k.kind,k.object_uuid
  FROM canonical_keys k LEFT JOIN provenance_identity r USING(kind,object_uuid)
  WHERE r.object_uuid IS NULL
UNION ALL
SELECT 'extra'::text,r.kind,r.object_uuid
  FROM provenance_identity r LEFT JOIN canonical_keys k USING(kind,object_uuid)
  WHERE k.object_uuid IS NULL;

-- Extend the blocker list rather than changing existing verification status.
-- A calibration is a dated record; instrument status is not a timeless flag.
CREATE OR REPLACE VIEW v_measurement_release_blockers AS
SELECT m.measurement_id,m.canonical_id,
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
         CASE WHEN m.measured_at > c.expires_at THEN 'measurement_after_calibration_expiry' END,
         CASE WHEN m.machine_id IS NULL THEN 'missing_machine' END,
         CASE WHEN m.quantity IS NULL OR btrim(m.quantity) = '' THEN 'missing_quantity' END,
         CASE WHEN m.instrument_id IS NULL THEN 'missing_instrument' END,
         CASE WHEN c.calibration_id IS NOT NULL AND c.instrument_id IS NULL THEN 'calibration_instrument_unassigned' END,
         CASE WHEN m.instrument_id IS NOT NULL AND c.instrument_id IS NOT NULL AND m.instrument_id <> c.instrument_id THEN 'calibration_instrument_mismatch' END,
         CASE WHEN a.machine_id IS NOT NULL AND m.machine_id IS NOT NULL AND a.machine_id <> m.machine_id THEN 'asset_machine_mismatch' END,
         CASE WHEN p.machine_id IS NOT NULL AND m.machine_id IS NOT NULL AND p.machine_id <> m.machine_id THEN 'procedure_machine_mismatch' END
       ]::text[],NULL) AS blockers
FROM measurements m LEFT JOIN calibrations c USING(calibration_id)
LEFT JOIN assets a ON a.asset_id=m.asset_id
LEFT JOIN procedures p ON p.procedure_id=m.procedure_id;

-- Scope review, not inferred associations. An unassigned asset may be shared;
-- no forced machine assignment for generic records.
CREATE VIEW v_chapter_scope_review AS
SELECT 'claim'::object_kind AS kind,c.claim_id AS object_uuid,c.chapter_id,
       c.machine_id,ch.machine_id AS chapter_machine_id
FROM claims c JOIN chapters ch USING(chapter_id)
WHERE c.machine_id IS DISTINCT FROM ch.machine_id
UNION ALL
SELECT 'procedure'::object_kind,p.procedure_id,p.chapter_id,p.machine_id,ch.machine_id
FROM procedures p JOIN chapters ch USING(chapter_id)
WHERE p.machine_id IS DISTINCT FROM ch.machine_id;

-- Derived, live relational export contract. No AGE installation, graph mutation
-- or automatic legacy graph conversion. Excludes contact/serial fields.
CREATE VIEW v_graph_projection_vertices AS
SELECT 'contributor'::object_kind AS kind,contributor_id AS object_uuid,canonical_id,display_name AS title FROM contributors
UNION ALL SELECT 'license',license_id,canonical_id,short_name FROM licenses
UNION ALL SELECT 'source',source_id,canonical_id,title FROM sources
UNION ALL SELECT 'asset',asset_id,canonical_id,title FROM assets
UNION ALL SELECT 'measurement',measurement_id,canonical_id,title FROM measurements
UNION ALL SELECT 'procedure',procedure_id,canonical_id,title FROM procedures
UNION ALL SELECT 'chapter',chapter_id,canonical_id,title FROM chapters
UNION ALL SELECT 'claim',claim_id,canonical_id,statement FROM claims
UNION ALL SELECT 'revision',revision_id,revision_id::text,version FROM revisions
UNION ALL SELECT 'event',event_id,event_id::text,action FROM events
UNION ALL SELECT 'machine',machine_id,canonical_id,manufacturer||' '||model_number FROM machines
UNION ALL SELECT 'instrument',instrument_id,canonical_id,instrument_type FROM instruments;

CREATE VIEW v_graph_projection_edges AS
SELECT relationship_id,from_kind,from_uuid,relationship_kind,to_kind,to_uuid,
       confidence,evidence_level,source_id,metadata FROM relationships
OFFSET 0; -- intentionally not an automatically updatable view

-- ADR-0009 edge directions are a review contract, not a silent rewrite of
-- pre-existing relationships. Other baseline kinds have no direction rule
-- in this ADR; do not invent one. This checks types, not scientific support.
CREATE VIEW v_graph_projection_semantic_review AS
SELECT relationship_id,from_kind,relationship_kind,to_kind
FROM relationships
WHERE NOT CASE relationship_kind
  WHEN 'supports' THEN from_kind IN ('source','measurement','asset','procedure','claim') AND to_kind='claim'
  WHEN 'refutes' THEN from_kind IN ('source','measurement','claim') AND to_kind='claim'
  WHEN 'derived_from' THEN from_kind='claim' AND to_kind IN ('claim','measurement','source')
  WHEN 'validates' THEN from_kind='measurement' AND to_kind='claim'
  WHEN 'illustrates' THEN from_kind='asset' AND to_kind IN ('claim','procedure','chapter')
  WHEN 'calibrates' THEN from_kind='instrument' AND to_kind='measurement'
  WHEN 'contains' THEN from_kind='chapter' AND to_kind IN ('claim','procedure','measurement','asset')
  WHEN 'uses' THEN from_kind='procedure' AND to_kind IN ('instrument','asset')
  WHEN 'measures' THEN from_kind='measurement' AND to_kind IN ('machine','asset')
  ELSE true
END;

-- Compare pre-existing graph tables to the current relational export. Keep
-- multiplicity; legacy edge rows have no relationship_id or source_id, so
-- exact source/edge identity cannot be established by this comparison.
CREATE VIEW v_graph_projection_node_mismatch AS
WITH canonical AS (SELECT * FROM v_graph_projection_vertices),
legacy AS (SELECT object_kind AS kind,object_uuid,canonical_id,title FROM graph_nodes)
SELECT 'missing_or_changed'::text AS mismatch,x.* FROM
  (SELECT * FROM canonical EXCEPT ALL SELECT * FROM legacy) x
UNION ALL
SELECT 'extra_or_stale'::text,x.* FROM
  (SELECT * FROM legacy EXCEPT ALL SELECT * FROM canonical) x;

CREATE VIEW v_graph_projection_edge_mismatch AS
WITH canonical AS (
  SELECT from_kind,from_uuid,relationship_kind,to_kind,to_uuid,confidence,evidence_level,metadata
  FROM v_graph_projection_edges
), legacy AS (
  SELECT f.object_kind AS from_kind,f.object_uuid AS from_uuid,e.relationship_kind,
         t.object_kind AS to_kind,t.object_uuid AS to_uuid,e.confidence,e.evidence_level,e.metadata
  FROM graph_edges e JOIN graph_nodes f ON e.from_node=f.node_uuid
  JOIN graph_nodes t ON e.to_node=t.node_uuid
)
SELECT 'missing_or_changed'::text AS mismatch,x.* FROM
  (SELECT * FROM canonical EXCEPT ALL SELECT * FROM legacy) x
UNION ALL
SELECT 'extra_or_stale'::text,x.* FROM
  (SELECT * FROM legacy EXCEPT ALL SELECT * FROM canonical) x;
COMMIT;
