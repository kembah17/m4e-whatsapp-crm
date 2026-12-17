-- ============================================================
-- Migration 106: Import Corrections & Templates
-- Supports correction feedback loop (G10) and import presets (G12)
-- ============================================================

-- ── Import Corrections ──────────────────────────────────────
-- Tracks user corrections to OCR/AI extraction results so we
-- can improve future accuracy with correction hints.

CREATE TABLE IF NOT EXISTS import_corrections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('contacts', 'products', 'inventory')),
  field_name TEXT NOT NULL,
  original_value TEXT,
  corrected_value TEXT,
  source_type TEXT,
  document_type TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE import_corrections ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own corrections" ON import_corrections
  FOR ALL USING (
    account_id IN (
      SELECT account_id FROM profiles WHERE user_id = auth.uid()
    )
  );

CREATE INDEX idx_corrections_account ON import_corrections(account_id);
CREATE INDEX idx_corrections_field ON import_corrections(entity_type, field_name);

-- ── Import Templates / Presets ──────────────────────────────
-- Lets users save and reuse import configurations.

CREATE TABLE IF NOT EXISTS import_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('contacts', 'products', 'inventory')),
  source_type TEXT NOT NULL,
  column_mapping JSONB DEFAULT '{}',
  default_tags TEXT[] DEFAULT '{}',
  confidence_threshold NUMERIC DEFAULT 0.5,
  auto_skip_duplicates BOOLEAN DEFAULT false,
  notes TEXT,
  use_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE import_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own templates" ON import_templates
  FOR ALL USING (
    account_id IN (
      SELECT account_id FROM profiles WHERE user_id = auth.uid()
    )
  );

CREATE INDEX idx_templates_account ON import_templates(account_id);
CREATE INDEX idx_templates_entity ON import_templates(account_id, entity_type);
