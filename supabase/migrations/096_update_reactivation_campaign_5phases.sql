-- Migration 096: Update Reactivation Campaign to 5-Phase Sequence
-- Previous: 3-step win-back (initial, reminder, final)
-- Updated: 5-phase dormant customer reactivation (checkin, value, offer, urgency, sunset)
-- Matches the automation template design and package orchestrator expectations

UPDATE campaign_templates
SET 
  name = 'Dormant Customer Reactivation',
  description = 'Re-engage contacts inactive for 60+ days with a proven 5-phase win-back sequence: check-in, value reminder, limited-time offer, urgency, and sunset.',
  sequence_steps = '[
    {"step": 1, "message_key": "checkin", "delay_minutes": 0},
    {"step": 2, "condition": "no_reply", "message_key": "value", "delay_minutes": 4320},
    {"step": 3, "condition": "no_reply", "message_key": "offer", "delay_minutes": 10080},
    {"step": 4, "condition": "no_reply", "message_key": "urgency", "delay_minutes": 14400},
    {"step": 5, "condition": "no_reply", "message_key": "sunset", "delay_minutes": 20160}
  ]'::jsonb,
  message_templates = '[
    {"key": "checkin", "name": "Phase 1: Check-In", "body": "Hi {{name}}, we noticed it has been a while since we last connected. We hope all is well! We have made some improvements we think you will love. Would you like to hear what is new?", "has_discount": false},
    {"key": "value", "name": "Phase 2: Value Reminder", "body": "Since your last visit, we have added new features and services that other customers are already benefiting from. Here is what you are missing out on — reply HELLO to get a quick update.", "has_discount": false},
    {"key": "offer", "name": "Phase 3: Win-Back Offer", "body": "We would love to welcome you back! As a valued customer, here is an exclusive offer just for you — valid for the next 7 days only. Reply OFFER to claim it before it expires.", "has_discount": true},
    {"key": "urgency", "name": "Phase 4: Urgency", "body": "Just a heads-up — your exclusive offer expires in 4 days. We do not want you to miss out. Reply OFFER to claim it now.", "has_discount": true},
    {"key": "sunset", "name": "Phase 5: Sunset", "body": "Hi {{name}}, we respect your time and do not want to send messages you do not find useful. This is our final message. Reply STAY to keep hearing from us, or we will remove you from our list. Either way, we wish you all the best!", "has_discount": false}
  ]'::jsonb,
  what_it_does = 'Automatically re-engages customers who have been inactive for 60+ days through a carefully timed 5-phase sequence. Each phase escalates from a soft check-in to a final sunset message, giving customers multiple opportunities to re-engage.',
  why_you_need_it = 'Dormant customers represent untapped revenue. This campaign recovers 15-30% of inactive customers at zero ad spend, using proven psychological triggers: curiosity, FOMO, exclusivity, urgency, and loss aversion.',
  how_it_works = 'Day 0: Personalised check-in. Day 3: Value reminder showing what is new. Day 7: Exclusive limited-time offer. Day 10: Urgency reminder. Day 14: Final sunset message with binary stay/go choice. Sequence stops automatically if the customer replies at any phase.',
  best_for = 'Businesses with 100+ contacts who have not purchased or interacted in 60+ days. Especially effective for retail, services, and subscription businesses.',
  example_result = 'A Lagos retail business reactivated 127 of 430 dormant customers (29.5%) in 30 days, generating ₦2.1M in recovered revenue at zero ad spend.',
  updated_at = NOW()
WHERE slug = 'win_back';

-- Verify the update
DO $$
DECLARE
  step_count int;
BEGIN
  SELECT jsonb_array_length(sequence_steps) INTO step_count
  FROM campaign_templates
  WHERE slug = 'win_back';

  IF step_count IS NULL THEN
    RAISE WARNING 'campaign_templates row with slug=win_back not found. Migration had no effect.';
  ELSIF step_count != 5 THEN
    RAISE EXCEPTION 'Expected 5 sequence steps but found %. Migration verification failed.', step_count;
  ELSE
    RAISE NOTICE 'Migration 096 verified: win_back campaign now has 5 phases.';
  END IF;
END $$;
