-- Migration 103: Per-account frequency cap overrides
-- Adds a JSONB column to accounts for client-configurable broadcast caps.
-- System defaults apply when NULL or when a channel key is absent.
-- An RPC validates caps stay within allowed maximums.

ALTER TABLE accounts
  ADD COLUMN IF NOT EXISTS frequency_caps JSONB;

COMMENT ON COLUMN accounts.frequency_caps IS
  'Per-channel weekly broadcast caps. Shape: {"whatsapp": 5, "email": 4, "sms": 3}. '
  'NULL or missing keys fall back to system defaults. Values are clamped to max limits server-side.';

-- Helper RPC: update frequency caps with server-side validation.
-- Accepts a JSONB object, clamps each value to [1, max], returns the
-- sanitised result that was actually stored.
CREATE OR REPLACE FUNCTION update_frequency_caps(
  p_account_id UUID,
  p_caps JSONB
) RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_max JSONB := '{"whatsapp": 10, "email": 8, "sms": 6}'::jsonb;
  v_defaults JSONB := '{"whatsapp": 3, "email": 2, "sms": 2}'::jsonb;
  v_sanitised JSONB := '{}'::jsonb;
  v_channel TEXT;
  v_val INT;
  v_max_val INT;
BEGIN
  -- Only allow admin+ to change caps
  IF NOT is_account_member(p_account_id, 'admin') THEN
    RAISE EXCEPTION 'Insufficient permissions';
  END IF;

  -- Sanitise: only accept known channels, clamp to [1, max]
  FOR v_channel IN SELECT unnest(ARRAY['whatsapp', 'email', 'sms'])
  LOOP
    v_max_val := (v_max ->> v_channel)::int;
    IF p_caps ? v_channel THEN
      v_val := GREATEST(1, LEAST((p_caps ->> v_channel)::int, v_max_val));
    ELSE
      -- Keep existing or use default
      v_val := NULL;
    END IF;
    IF v_val IS NOT NULL THEN
      v_sanitised := v_sanitised || jsonb_build_object(v_channel, v_val);
    END IF;
  END LOOP;

  UPDATE accounts
  SET frequency_caps = CASE
        WHEN v_sanitised = '{}'::jsonb THEN NULL
        ELSE v_sanitised
      END,
      updated_at = now()
  WHERE id = p_account_id;

  RETURN v_sanitised;
END;
$$;

ALTER FUNCTION update_frequency_caps(UUID, JSONB) OWNER TO postgres;
GRANT EXECUTE ON FUNCTION update_frequency_caps(UUID, JSONB) TO authenticated, service_role;
