-- ============================================================
-- Migration 105: Add multi-entity support to import_sessions
--
-- Adds entity_type column and collected arrays for products
-- and inventory to support importing products and stock data
-- via WhatsApp alongside existing contact imports.
-- ============================================================

-- Add entity_type to distinguish contact/product/inventory sessions
ALTER TABLE import_sessions
  ADD COLUMN IF NOT EXISTS entity_type TEXT NOT NULL DEFAULT 'contacts'
  CHECK (entity_type IN ('contacts', 'products', 'inventory'));

-- Add collected arrays for products and inventory
ALTER TABLE import_sessions
  ADD COLUMN IF NOT EXISTS collected_products JSONB NOT NULL DEFAULT '[]'::jsonb;

ALTER TABLE import_sessions
  ADD COLUMN IF NOT EXISTS collected_inventory JSONB NOT NULL DEFAULT '[]'::jsonb;

-- Index for filtering by entity_type
CREATE INDEX IF NOT EXISTS idx_import_sessions_entity_type
  ON import_sessions(entity_type);

COMMENT ON COLUMN import_sessions.entity_type IS 'Type of entities being imported: contacts, products, or inventory';
COMMENT ON COLUMN import_sessions.collected_products IS 'Array of ParsedProduct objects collected during product import';
COMMENT ON COLUMN import_sessions.collected_inventory IS 'Array of ParsedInventoryItem objects collected during inventory import';
