-- Email activity log for tracking all outbound emails
CREATE TABLE IF NOT EXISTS email_activity (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact_id UUID REFERENCES contacts(id) ON DELETE SET NULL,
  brevo_message_id TEXT,
  recipient_email TEXT NOT NULL,
  recipient_name TEXT,
  subject TEXT NOT NULL,
  source TEXT NOT NULL DEFAULT 'manual',
  status TEXT NOT NULL DEFAULT 'sent',
  error_message TEXT,
  opened_at TIMESTAMPTZ,
  clicked_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  bounced_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes for common queries
CREATE INDEX IF NOT EXISTS idx_email_activity_account ON email_activity(account_id);
CREATE INDEX IF NOT EXISTS idx_email_activity_contact ON email_activity(contact_id);
CREATE INDEX IF NOT EXISTS idx_email_activity_brevo_id ON email_activity(brevo_message_id);
CREATE INDEX IF NOT EXISTS idx_email_activity_status ON email_activity(account_id, status);
CREATE INDEX IF NOT EXISTS idx_email_activity_created ON email_activity(account_id, created_at DESC);

-- RLS
ALTER TABLE email_activity ENABLE ROW LEVEL SECURITY;

CREATE POLICY email_activity_service ON email_activity
  FOR ALL TO service_role USING (true) WITH CHECK (true);

CREATE POLICY email_activity_read ON email_activity
  FOR SELECT TO authenticated
  USING (account_id IN (
    SELECT account_id FROM profiles WHERE user_id = auth.uid()
  ));
