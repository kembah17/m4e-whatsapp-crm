-- Migration 102: Channel engagement tracking for preference learning
-- Records engagement events per contact per channel to calculate preferred channel

CREATE TABLE IF NOT EXISTS channel_engagement (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  contact_id UUID NOT NULL REFERENCES contacts(id) ON DELETE CASCADE,
  channel TEXT NOT NULL,
  engagement_type TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_engagement_contact ON channel_engagement(contact_id, channel, created_at DESC);
CREATE INDEX idx_engagement_account ON channel_engagement(account_id);

ALTER TABLE channel_engagement ENABLE ROW LEVEL SECURITY;
CREATE POLICY engagement_service ON channel_engagement FOR ALL TO service_role USING (true) WITH CHECK (true);
CREATE POLICY engagement_read ON channel_engagement FOR SELECT TO authenticated
  USING (account_id IN (SELECT account_id FROM profiles WHERE user_id = auth.uid()));
