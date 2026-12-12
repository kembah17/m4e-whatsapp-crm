-- Migration 098: Email Templates Table
-- Created: 2026-12-12
-- Purpose: Store reusable email templates for campaigns, broadcasts, and automations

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
  variables JSONB DEFAULT '[]'::jsonb,
  is_preset BOOLEAN DEFAULT false,
  is_active BOOLEAN DEFAULT true,
  usage_count INTEGER DEFAULT 0,
  last_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE email_templates ENABLE ROW LEVEL SECURITY;

-- Service role bypass
CREATE POLICY email_templates_service ON email_templates
  FOR ALL USING (auth.role() = 'service_role');

-- Authenticated users can read presets + own account templates
CREATE POLICY email_templates_select ON email_templates
  FOR SELECT TO authenticated
  USING (is_preset = true OR account_id = (auth.jwt() -> 'app_metadata' ->> 'account_id')::uuid);

-- Authenticated users can insert to own account
CREATE POLICY email_templates_insert ON email_templates
  FOR INSERT TO authenticated
  WITH CHECK (account_id = (auth.jwt() -> 'app_metadata' ->> 'account_id')::uuid);

-- Authenticated users can update own account templates
CREATE POLICY email_templates_update ON email_templates
  FOR UPDATE TO authenticated
  USING (account_id = (auth.jwt() -> 'app_metadata' ->> 'account_id')::uuid);

-- Authenticated users can delete own non-preset templates
CREATE POLICY email_templates_delete ON email_templates
  FOR DELETE TO authenticated
  USING (account_id = (auth.jwt() -> 'app_metadata' ->> 'account_id')::uuid AND is_preset = false);

CREATE INDEX idx_email_templates_account ON email_templates(account_id);
CREATE INDEX idx_email_templates_category ON email_templates(category);
CREATE INDEX idx_email_templates_preset ON email_templates(is_preset) WHERE is_preset = true;
