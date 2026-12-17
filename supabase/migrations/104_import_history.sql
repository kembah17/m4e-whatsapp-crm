-- Add new columns to import_history for multi-entity support
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS entity_type TEXT;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS source_type TEXT;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS items_imported INTEGER DEFAULT 0;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS items_updated INTEGER DEFAULT 0;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS items_failed INTEGER DEFAULT 0;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS items_duplicate INTEGER DEFAULT 0;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS import_tag TEXT;
ALTER TABLE import_history ADD COLUMN IF NOT EXISTS created_by UUID;

-- Backfill entity_type for existing rows
UPDATE import_history SET entity_type = 'contacts' WHERE entity_type IS NULL;

-- Backfill source_type from source column
UPDATE import_history SET source_type = source WHERE source_type IS NULL AND source IS NOT NULL;

-- Backfill items columns from old columns
UPDATE import_history SET 
  items_imported = COALESCE(imported, 0),
  items_failed = COALESCE(failed, 0),
  items_duplicate = COALESCE(duplicates, 0)
WHERE items_imported = 0 AND imported > 0;
