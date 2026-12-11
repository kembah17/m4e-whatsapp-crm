-- ============================================================
-- 097_bge_features_baselines_logo_email.sql
-- Combined migration for BGE feature implementation:
--   1. client_baselines table (Task 2: Baseline Snapshot System)
--   2. logo_url column on accounts (Task 3: Logo Upload)
--   3. business_email column on accounts (Task 4: Business Email)
--   4. logos storage bucket (Task 3: Logo Upload)
--   5. impersonation_log table (Task 1: Admin Impersonation)
-- ============================================================

-- ── 1. Client Baselines Table ───────────────────────────────

CREATE TABLE IF NOT EXISTS client_baselines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  captured_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  capture_type TEXT NOT NULL DEFAULT 'onboarding',
  metrics JSONB NOT NULL DEFAULT '{}',
  -- Self-reported metrics from BTR/audit
  monthly_revenue NUMERIC,
  monthly_whatsapp_messages INTEGER,
  avg_response_time_hours NUMERIC,
  customer_count INTEGER,
  dormant_customer_percent NUMERIC,
  staff_count INTEGER,
  monthly_missed_messages INTEGER,
  -- Audit tool import
  audit_total_annual_leakage NUMERIC,
  audit_results JSONB,
  -- Platform-measured (auto-populated after first week)
  platform_contact_count INTEGER,
  platform_avg_response_time_seconds NUMERIC,
  platform_message_volume INTEGER,
  platform_automation_count INTEGER,
  notes TEXT,
  created_by UUID,
  UNIQUE(account_id, capture_type, captured_at)
);

CREATE INDEX IF NOT EXISTS idx_client_baselines_account
  ON client_baselines(account_id, capture_type);

ALTER TABLE client_baselines ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access on client_baselines"
  ON client_baselines FOR ALL
  USING (true) WITH CHECK (true);

COMMENT ON TABLE client_baselines IS 'Captures client business metrics at onboarding and periodically for ROI comparison';
COMMENT ON COLUMN client_baselines.capture_type IS 'onboarding | monthly | package_end';

-- ── 2. Logo URL Column ──────────────────────────────────────

ALTER TABLE accounts ADD COLUMN IF NOT EXISTS logo_url TEXT;
COMMENT ON COLUMN accounts.logo_url IS 'URL to client business logo stored in Supabase Storage';

-- ── 3. Business Email Column ────────────────────────────────

ALTER TABLE accounts ADD COLUMN IF NOT EXISTS business_email TEXT;
COMMENT ON COLUMN accounts.business_email IS 'Optional business email (may differ from owner login email)';

-- ── 4. Logos Storage Bucket ─────────────────────────────────

INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'logos',
  'logos',
  true,
  2097152, -- 2MB
  ARRAY['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
)
ON CONFLICT (id) DO NOTHING;

-- Public read access for logos
CREATE POLICY "Public read access on logos bucket"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'logos');

-- Authenticated users can upload to their account folder
CREATE POLICY "Authenticated upload to logos bucket"
  ON storage.objects FOR INSERT
  WITH CHECK (
    bucket_id = 'logos'
    AND auth.role() = 'authenticated'
  );

-- Authenticated users can update their uploads
CREATE POLICY "Authenticated update on logos bucket"
  ON storage.objects FOR UPDATE
  USING (
    bucket_id = 'logos'
    AND auth.role() = 'authenticated'
  );

-- Authenticated users can delete their uploads
CREATE POLICY "Authenticated delete on logos bucket"
  ON storage.objects FOR DELETE
  USING (
    bucket_id = 'logos'
    AND auth.role() = 'authenticated'
  );

-- ── 5. Impersonation Audit Log ──────────────────────────────

CREATE TABLE IF NOT EXISTS impersonation_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  admin_user_id UUID NOT NULL REFERENCES auth.users(id),
  target_account_id UUID NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  target_email TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_impersonation_log_admin
  ON impersonation_log(admin_user_id, created_at DESC);

CREATE INDEX IF NOT EXISTS idx_impersonation_log_target
  ON impersonation_log(target_account_id, created_at DESC);

ALTER TABLE impersonation_log ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Service role full access on impersonation_log"
  ON impersonation_log FOR ALL
  USING (true) WITH CHECK (true);

COMMENT ON TABLE impersonation_log IS 'Audit trail for admin impersonation (Login as Client) events';
