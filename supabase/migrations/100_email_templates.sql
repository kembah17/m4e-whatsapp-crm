-- ============================================================
-- Migration 100: Email Templates
-- Stores reusable email templates (presets + custom per-account)
-- ============================================================

CREATE TABLE IF NOT EXISTS email_templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID REFERENCES accounts(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'general' CHECK (category IN (
    'reactivation', 'nurture', 'welcome', 'promotion', 'notification',
    'follow_up', 'feedback', 'appointment', 'payment', 'general'
  )),
  subject TEXT NOT NULL,
  html_body TEXT NOT NULL,
  text_body TEXT,
  variables JSONB DEFAULT '[]',
  is_preset BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- Presets are visible to all authenticated users; custom templates scoped to account
CREATE POLICY email_templates_select ON email_templates FOR SELECT
  USING (is_preset = true OR is_account_member(account_id, 'viewer'));

CREATE POLICY email_templates_insert ON email_templates FOR INSERT
  WITH CHECK (is_account_member(account_id, 'agent'));

CREATE POLICY email_templates_update ON email_templates FOR UPDATE
  USING (is_account_member(account_id, 'agent'));

CREATE POLICY email_templates_delete ON email_templates FOR DELETE
  USING (is_account_member(account_id, 'admin') AND is_preset = false);

CREATE INDEX idx_email_templates_account ON email_templates(account_id);
CREATE INDEX idx_email_templates_category ON email_templates(category);
CREATE INDEX idx_email_templates_preset ON email_templates(is_preset) WHERE is_preset = true;

DROP TRIGGER IF EXISTS set_updated_at ON email_templates;
CREATE TRIGGER set_updated_at BEFORE UPDATE ON email_templates
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
