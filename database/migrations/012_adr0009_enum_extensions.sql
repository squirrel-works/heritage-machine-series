-- CP-020: additive ADR-0009 kinds. Commit before referencing new enum values.
BEGIN;
ALTER TYPE object_kind ADD VALUE 'machine';
ALTER TYPE object_kind ADD VALUE 'instrument';
ALTER TYPE relationship_kind ADD VALUE 'calibrates';
ALTER TYPE relationship_kind ADD VALUE 'uses';
ALTER TYPE relationship_kind ADD VALUE 'measures';
COMMIT;
