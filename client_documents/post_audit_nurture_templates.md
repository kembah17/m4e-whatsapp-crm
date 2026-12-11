# Post-Audit Lead Nurture - WhatsApp Templates for Meta Submission

> **Purpose**: These templates are designed for the post-audit lead nurture sequence.
> They are sent to prospects who complete the WhatsApp Leakage Audit on the M4E website.
> All templates comply with Meta's WhatsApp Business Platform template guidelines.
>
> **Submission**: Submit via WhatsApp Manager or Graph API `POST /{waba_id}/message_templates`
>
> **Variables**: `{{1}}` = contact name, `{{2}}` = business name, `{{3}}` = monetary value, etc.

---

## Template 1: audit_thank_you

- **Category**: MARKETING
- **Language**: en
- **Header**: None
- **Body**:
  ```
  Hi {{1}}, thank you for completing the WhatsApp Leakage Audit for {{2}}. Your results show ₦{{3}} in annual leakage. The good news — every naira is recoverable. We've saved your detailed report. Reply STOP to opt out.
  ```
- **Footer**: Marketing4Effect
- **Buttons**:
  - QUICK_REPLY: "View My Results"
  - QUICK_REPLY: "Book a Review"
- **Variables**:
  - `{{1}}` — Contact first name
  - `{{2}}` — Business name
  - `{{3}}` — Total annual leakage (formatted number, e.g., "4,200,000")
- **Trigger**: Day 0 — Immediately after audit completion and PDF download
- **Sample Values**: `{{1}}` = "Chidi", `{{2}}` = "Chidi Motors", `{{3}}` = "4,200,000"

---

## Template 2: audit_social_proof

- **Category**: MARKETING
- **Language**: en
- **Header**: None
- **Body**:
  ```
  Hi {{1}}, did you know a Lagos retailer recovered ₦4.2M in leaked revenue within 90 days? Your {{2}} audit showed similar patterns. Want to see how this applies to your business? Reply STOP to opt out.
  ```
- **Footer**: Marketing4Effect
- **Buttons**:
  - QUICK_REPLY: "Tell Me More"
  - QUICK_REPLY: "Book a Review"
- **Variables**:
  - `{{1}}` — Contact first name
  - `{{2}}` — Business name
- **Trigger**: Day 2 — Social proof follow-up
- **Sample Values**: `{{1}}` = "Chidi", `{{2}}` = "Chidi Motors"

---

## Template 3: audit_top_leakage

- **Category**: MARKETING
- **Language**: en
- **Header**: None
- **Body**:
  ```
  Hi {{1}}, your biggest leakage area is {{2}}, costing {{3}} approximately ₦{{4}}/year. Our Business Growth Engine fixes this with {{5}}. Want a free 30-min review? Reply STOP to opt out.
  ```
- **Footer**: Marketing4Effect
- **Buttons**:
  - QUICK_REPLY: "Book Free Review"
  - QUICK_REPLY: "Not Now"
- **Variables**:
  - `{{1}}` — Contact first name
  - `{{2}}` — Top leakage type (e.g., "Response Leakage")
  - `{{3}}` — Business name
  - `{{4}}` — Top leakage annual amount (formatted number)
  - `{{5}}` — BGE solution summary (e.g., "AI Chatbot + Auto-routing")
- **Trigger**: Day 5 — Targeted leakage focus
- **Sample Values**: `{{1}}` = "Chidi", `{{2}}` = "Response Leakage", `{{3}}` = "Chidi Motors", `{{4}}` = "1,800,000", `{{5}}` = "AI Chatbot + Auto-routing"
- **Note**: Body is 198 characters with sample values — within Meta's 1024 char limit

---

## Template 4: audit_btr_invite

- **Category**: MARKETING
- **Language**: en
- **Header**: None
- **Body**:
  ```
  Hi {{1}}, I'd like to invite you to a free Business Technology Review for {{2}}. In 45 minutes, we'll review your audit, demo solutions, and create a recovery plan. Only 5 spots per week. Reply STOP to opt out.
  ```
- **Footer**: Marketing4Effect
- **Buttons**:
  - QUICK_REPLY: "Book My Spot"
  - QUICK_REPLY: "Send More Info"
- **Variables**:
  - `{{1}}` — Contact first name
  - `{{2}}` — Business name
- **Trigger**: Day 10 — BTR invitation
- **Sample Values**: `{{1}}` = "Chidi", `{{2}}` = "Chidi Motors"

---

## Template 5: audit_results_expiry

- **Category**: MARKETING
- **Language**: en
- **Header**: None
- **Body**:
  ```
  Hi {{1}}, your WhatsApp Leakage Audit results for {{2}} expire in 10 days. Since the audit, you've potentially lost another ₦{{3}} in leakage. Book a free review before results expire. Reply STOP to opt out.
  ```
- **Footer**: Marketing4Effect
- **Buttons**:
  - QUICK_REPLY: "Book Now"
  - QUICK_REPLY: "Remind Me Later"
- **Variables**:
  - `{{1}}` — Contact first name
  - `{{2}}` — Business name
  - `{{3}}` — Monthly leakage amount (formatted number)
- **Trigger**: Day 20 — Urgency / expiry warning
- **Sample Values**: `{{1}}` = "Chidi", `{{2}}` = "Chidi Motors", `{{3}}` = "350,000"

---

## Submission Checklist

- [ ] All templates include "Reply STOP to opt out" for compliance
- [ ] All templates are under 1024 characters (body)
- [ ] Category is MARKETING for all (requires opt-in)
- [ ] Quick reply buttons are under 20 characters each
- [ ] No URL buttons (avoids URL verification delays)
- [ ] Sample values provided for all variables
- [ ] Templates follow Meta naming convention (lowercase, underscores)
- [ ] Footer set to "Marketing4Effect" for brand consistency

## Graph API Submission Example

```bash
curl -X POST "https://graph.facebook.com/v21.0/{WABA_ID}/message_templates" \
  -H "Authorization: Bearer {ACCESS_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "audit_thank_you",
    "language": "en",
    "category": "MARKETING",
    "components": [
      {
        "type": "BODY",
        "text": "Hi {{1}}, thank you for completing the WhatsApp Leakage Audit for {{2}}. Your results show ₦{{3}} in annual leakage. The good news — every naira is recoverable. We've saved your detailed report. Reply STOP to opt out.",
        "example": {
          "body_text": [["Chidi", "Chidi Motors", "4,200,000"]]
        }
      },
      {
        "type": "FOOTER",
        "text": "Marketing4Effect"
      },
      {
        "type": "BUTTONS",
        "buttons": [
          { "type": "QUICK_REPLY", "text": "View My Results" },
          { "type": "QUICK_REPLY", "text": "Book a Review" }
        ]
      }
    ]
  }'
```

## Automation Integration Notes

- Email nurture is handled by Brevo (lead sent via `/api/contact` on audit completion)
- WhatsApp nurture requires phone number from lead capture form
- Day 0 email is automatic via Brevo workflow
- WhatsApp templates are sent via BGE automation engine when phone is available
- If no phone number, fall back to email-only sequence
- Sequence defined in `src/lib/automations/nurture-templates.ts`
- Solution mapping in `src/lib/btr/solution-mapping.ts`
