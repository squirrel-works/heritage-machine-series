-- Evidence levels are enum values, not rows to duplicate.
-- Safe assertion after baseline schema; no data changes.
DO $$
BEGIN
  IF enum_range(NULL::evidence_level) <> ARRAY['A','B','C','D','E']::evidence_level[] THEN
    RAISE EXCEPTION 'unexpected evidence level enumeration';
  END IF;
END
$$;
