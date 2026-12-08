-- ============================================================
-- 095_accounts_business_name.sql
-- Add business_name column to accounts table
-- Required by client provisioning engine (line 306)
-- Note: industry and business_size already exist in production
-- ============================================================

ALTER TABLE accounts ADD COLUMN IF NOT EXISTS business_name TEXT;

COMMENT ON COLUMN accounts.business_name IS 'Client business name (may differ from account display name)';
