-- Migration 101: Frequency capping for dual-channel campaigns
-- Tracks messages sent per contact per channel to enforce weekly limits

CREATE TABLE IF NOT EXISTS message_frequency (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  channel TEXT NOT NULL, -- 'whatsapp', 'email', 'sms'
  sent_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  source TEXT NOT NULL DEFAULT 'automation', -- 'automation', 'campaign', 'broadcast', 'manual'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_freq_contact_channel ON message_frequency(contact_id, channel, sent_at DESC);
CREATE INDEX idx_freq_account ON message_frequency(account_id);

ALTER TABLE message_frequency ENABLE ROW LEVEL SECURITY;
CREATE POLICY freq_service ON message_frequency FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY freq_read ON message_frequency FOR SELECT TO authenticated
  USING (account_id IN (SELECT account_id FROM profiles WHERE user_id = auth.uid()));
