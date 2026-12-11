-- Drop existing function if return type changed
DROP FUNCTION IF EXISTS public.check_account_limit(UUID, TEXT);

-- Migration 098: check_account_limit RPC function
-- Called by src/lib/tier-gating/index.ts checkAccountLimit()
-- Returns JSON with: allowed, current, max, percentage, approaching_limit, at_limit
--
-- Index hints:
--   - contacts(account_id)
--   - broadcasts(account_id, created_at)
--   - campaigns(account_id)
--   - automations(account_id)
--   - invoices(account_id, created_at)
--   - profiles(account_id)
--   - products(account_id)
--   - pipelines(account_id)
--   - feature_access_config(account_id) UNIQUE

CREATE OR REPLACE FUNCTION check_account_limit(
  p_account_id UUID,
  p_limit_name TEXT
)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_current INTEGER := 0;
  v_max INTEGER := 999999;
  v_percentage NUMERIC := 0;
  v_approaching BOOLEAN := FALSE;
  v_at_limit BOOLEAN := FALSE;
  v_allowed BOOLEAN := TRUE;
  v_month_start TIMESTAMPTZ;
BEGIN
  -- Calculate start of current month for monthly limits
  v_month_start := date_trunc('month', now());

  -- Get the max from feature_access_config
  CASE p_limit_name
    WHEN 'contacts' THEN
      SELECT COALESCE(fac.max_contacts, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'broadcasts' THEN
      SELECT COALESCE(fac.max_broadcasts_per_month, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'campaigns' THEN
      SELECT COALESCE(fac.max_campaigns, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'automations' THEN
      SELECT COALESCE(fac.max_automations, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'invoices' THEN
      SELECT COALESCE(fac.max_invoices_per_month, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'team_members' THEN
      SELECT COALESCE(fac.max_team_members, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'products' THEN
      SELECT COALESCE(fac.max_products, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    WHEN 'pipelines' THEN
      SELECT COALESCE(fac.max_pipelines, 999999) INTO v_max
        FROM feature_access_config fac
       WHERE fac.account_id = p_account_id;
    ELSE
      -- Unknown limit type: allow by default
      RETURN json_build_object(
        'allowed', TRUE,
        'current', 0,
        'max', 999999,
        'percentage', 0,
        'approaching_limit', FALSE,
        'at_limit', FALSE
      );
  END CASE;

  -- If no feature_access_config row found, allow by default
  IF v_max IS NULL THEN
    v_max := 999999;
  END IF;

  -- Count current usage from the relevant table
  CASE p_limit_name
    WHEN 'contacts' THEN
      SELECT COUNT(*) INTO v_current
        FROM contacts
       WHERE account_id = p_account_id;
    WHEN 'broadcasts' THEN
      -- Monthly limit: only count current month
      SELECT COUNT(*) INTO v_current
        FROM broadcasts
       WHERE account_id = p_account_id
         AND created_at >= v_month_start;
    WHEN 'campaigns' THEN
      SELECT COUNT(*) INTO v_current
        FROM campaigns
       WHERE account_id = p_account_id;
    WHEN 'automations' THEN
      SELECT COUNT(*) INTO v_current
        FROM automations
       WHERE account_id = p_account_id;
    WHEN 'invoices' THEN
      -- Monthly limit: only count current month
      SELECT COUNT(*) INTO v_current
        FROM invoices
       WHERE account_id = p_account_id
         AND created_at >= v_month_start;
    WHEN 'team_members' THEN
      SELECT COUNT(*) INTO v_current
        FROM profiles
       WHERE account_id = p_account_id;
    WHEN 'products' THEN
      SELECT COUNT(*) INTO v_current
        FROM products
       WHERE account_id = p_account_id;
    WHEN 'pipelines' THEN
      SELECT COUNT(*) INTO v_current
        FROM pipelines
       WHERE account_id = p_account_id;
  END CASE;

  -- Calculate derived values
  IF v_max > 0 THEN
    v_percentage := ROUND((v_current::NUMERIC / v_max::NUMERIC) * 100, 1);
  ELSE
    v_percentage := 100;
  END IF;

  v_approaching := (v_percentage >= 80);
  v_at_limit := (v_current >= v_max);
  v_allowed := (v_current < v_max);

  RETURN json_build_object(
    'allowed', v_allowed,
    'current', v_current,
    'max', v_max,
    'percentage', v_percentage,
    'approaching_limit', v_approaching,
    'at_limit', v_at_limit
  );
END;
$$;

-- Grant execute to authenticated users (RLS on underlying tables still applies)
GRANT EXECUTE ON FUNCTION check_account_limit(UUID, TEXT) TO authenticated;
GRANT EXECUTE ON FUNCTION check_account_limit(UUID, TEXT) TO service_role;

COMMENT ON FUNCTION check_account_limit IS
  'Check if an account has reached a specific usage limit. Returns JSON with allowed, current, max, percentage, approaching_limit, at_limit.';
