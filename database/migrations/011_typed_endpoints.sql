-- CP-017: enforce the current baseline object-kind endpoints via a derived key registry.
-- Apply after candidate 010, in a reviewed copy only. No legacy rows repaired.
BEGIN;
CREATE TABLE provenance_identity (
  kind object_kind NOT NULL,
  object_uuid uuid NOT NULL,
  PRIMARY KEY (kind,object_uuid)
);
COMMENT ON TABLE provenance_identity IS
  'Derived registry of existing canonical table keys only. Not a second authoritative object store.';
REVOKE ALL ON TABLE provenance_identity FROM PUBLIC;

-- Security definer is needed for least-privilege application roles that may
-- write objects but cannot write the derived registry. Qualify all non-catalog
-- references and pin search_path. Review actual deployment/role policy separately.
CREATE FUNCTION public.sync_provenance_identity() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = pg_catalog AS $$
DECLARE k public.object_kind;
DECLARE u uuid;
BEGIN
  k := TG_ARGV[0]::public.object_kind;
  IF TG_OP = 'INSERT' THEN
    u := (to_jsonb(NEW)->>TG_ARGV[1])::uuid;
    INSERT INTO public.provenance_identity(kind,object_uuid) VALUES(k,u);
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    u := (to_jsonb(OLD)->>TG_ARGV[1])::uuid;
    DELETE FROM public.provenance_identity WHERE kind=k AND object_uuid=u;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'missing derived provenance identity: %, %',k,u USING ERRCODE='23503';
    END IF;
    RETURN OLD;
  ELSIF TG_OP = 'UPDATE' THEN
    IF (to_jsonb(NEW)->>TG_ARGV[1]) IS DISTINCT FROM (to_jsonb(OLD)->>TG_ARGV[1]) THEN
      RAISE EXCEPTION 'registered UUID is immutable' USING ERRCODE='55000';
    END IF;
    RETURN NEW;
  END IF;
  RAISE EXCEPTION 'unexpected operation' USING ERRCODE='55000';
END
$$;
CREATE FUNCTION public.deny_registered_truncate() RETURNS trigger
LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
  RAISE EXCEPTION 'registered object tables cannot be truncated'
    USING ERRCODE='55000';
END
$$;
REVOKE ALL ON FUNCTION public.sync_provenance_identity() FROM PUBLIC;

-- Install triggers and load keys under the same table locks and transaction.
-- No guesses for missing endpoints. Existing schema has no machine or
-- instrument object kinds: ADR-0009 reconciliation is a separate migration.
DO $$
DECLARE r record;
BEGIN
  FOR r IN SELECT * FROM (VALUES
    ('contributors','contributor','contributor_id'),
    ('licenses','license','license_id'),
    ('sources','source','source_id'),
    ('assets','asset','asset_id'),
    ('measurements','measurement','measurement_id'),
    ('procedures','procedure','procedure_id'),
    ('chapters','chapter','chapter_id'),
    ('claims','claim','claim_id'),
    ('revisions','revision','revision_id'),
    ('events','event','event_id')
  ) AS x(table_name,kind_name,id_col)
  LOOP
    EXECUTE format('LOCK TABLE public.%I IN SHARE ROW EXCLUSIVE MODE',r.table_name);
    EXECUTE format('INSERT INTO public.provenance_identity(kind,object_uuid) SELECT %L::public.object_kind,%I FROM public.%I',r.kind_name,r.id_col,r.table_name);
    EXECUTE format('CREATE TRIGGER trg_registered_key_sync AFTER INSERT OR DELETE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.sync_provenance_identity(%L,%L)',r.table_name,r.kind_name,r.id_col);
    EXECUTE format('CREATE TRIGGER trg_registered_key_immutable BEFORE UPDATE ON public.%I FOR EACH ROW EXECUTE FUNCTION public.sync_provenance_identity(%L,%L)',r.table_name,r.kind_name,r.id_col);
    EXECUTE format('CREATE TRIGGER trg_registered_no_truncate BEFORE TRUNCATE ON public.%I FOR EACH STATEMENT EXECUTE FUNCTION public.deny_registered_truncate()',r.table_name);
  END LOOP;
END
$$;

-- Native foreign keys give transactional endpoint existence and type checks.
-- Deferrable, initially immediate: callers may choose a transaction-local
-- deferred check for related inserts, but committed orphans are forbidden.
ALTER TABLE relationships ADD CONSTRAINT relationship_from_identity_fk
  FOREIGN KEY (from_kind,from_uuid) REFERENCES provenance_identity(kind,object_uuid)
  DEFERRABLE INITIALLY IMMEDIATE;
ALTER TABLE relationships ADD CONSTRAINT relationship_to_identity_fk
  FOREIGN KEY (to_kind,to_uuid) REFERENCES provenance_identity(kind,object_uuid)
  DEFERRABLE INITIALLY IMMEDIATE;
ALTER TABLE revisions ADD CONSTRAINT revision_object_identity_fk
  FOREIGN KEY (object_kind,object_uuid) REFERENCES provenance_identity(kind,object_uuid)
  DEFERRABLE INITIALLY IMMEDIATE;
ALTER TABLE events ADD CONSTRAINT event_object_identity_fk
  FOREIGN KEY (object_kind,object_uuid) REFERENCES provenance_identity(kind,object_uuid)
  DEFERRABLE INITIALLY IMMEDIATE;
ALTER TABLE graph_nodes ADD CONSTRAINT graph_object_identity_fk
  FOREIGN KEY (object_kind,object_uuid) REFERENCES provenance_identity(kind,object_uuid)
  DEFERRABLE INITIALLY IMMEDIATE;

-- Read-only reconciliation: both missing and extra keys must be absent.
CREATE VIEW v_provenance_identity_mismatch AS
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
)
SELECT 'missing'::text AS mismatch,k.kind,k.object_uuid
  FROM canonical_keys k LEFT JOIN provenance_identity r USING(kind,object_uuid)
  WHERE r.object_uuid IS NULL
UNION ALL
SELECT 'extra'::text,r.kind,r.object_uuid
  FROM provenance_identity r LEFT JOIN canonical_keys k USING(kind,object_uuid)
  WHERE k.object_uuid IS NULL;
COMMIT;
