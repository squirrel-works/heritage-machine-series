-- Baseline values are defined in 002; 012 adds ADR-0009 kinds.
-- Check baseline membership, including after additive 012; do not duplicate rows.
DO $$
BEGIN
  IF NOT enum_range(NULL::relationship_kind) @> ARRAY[
    'supports','refutes','derived_from','illustrates','requires','references',
    'validates','contains','appears_in','created_by'
  ]::relationship_kind[] THEN
    RAISE EXCEPTION 'required baseline relationship kind missing';
  END IF;
END
$$;
