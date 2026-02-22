# Marketing4Effect Website — Editing Guide

## How It Works

All website text lives in **one file**: `app/content.ts`

To change any text on the website, you only need to edit that single file.
No need to touch any other file.

---

## How to Edit

### Option A: Edit on GitHub (Easiest)
1. Go to https://github.com/kembah17/marketing4effect
2. Navigate to `app/content.ts`
3. Click the pencil icon (Edit)
4. Find the text you want to change
5. Edit it — keep the quotes around the text
6. Click "Commit changes"
7. Vercel auto-deploys in ~30 seconds

### Option B: Ask the AI
Tell me what text to change and I will update `content.ts` and push it.

---

## File Structure

`app/content.ts` is organized by page:

```
content
├── meta          → SEO titles, descriptions, keywords
├── nav           → Navigation links, logo text, CTA button
├── home
│   ├── hero          → Main headline, subtitle, buttons
│   ├── features      → "What We Do" section cards
│   ├── howItWorks    → "Four Phases" section
│   ├── testimonials  → Client quotes
│   └── cta           → Bottom call-to-action
├── services
│   ├── hero          → Page title and intro
│   ├── phases[]      → 4 service phases with deliverables
│   └── cta           → Bottom call-to-action
├── pricing
│   ├── hero          → Page title and intro
│   ├── individualPhases → 3 pricing tiers
│   ├── fullEngagement  → Full package pricing
│   ├── unicorn         → Revenue-share model
│   └── cta             → Bottom call-to-action
├── about
│   ├── hero          → Page title and intro
│   ├── founder       → Founder section
│   ├── milestones[]  → Company milestones
│   ├── values[]      → Company values
│   ├── whyUs         → Why choose us section
│   └── cta           → Bottom call-to-action
├── contact
│   ├── hero          → Page title and intro
│   ├── sidebar       → Contact info and reasons
│   ├── form          → All form labels and placeholders
│   └── cta           → Bottom call-to-action
└── footer            → Footer text, links, contact info
```

---

## Common Edits

### Change the homepage headline
Find in `content.ts`:
```typescript
hero: {
  headline: 'We make businesses that need you, know you',
```
Change the text inside the quotes.

### Change pricing
Find in `content.ts`:
```typescript
individualPhases: {
  tiers: [
    { name: 'Know Your Market', price: '₦1,100,000', ...
```
Change the price value.

### Change contact info
Find in `content.ts`:
```typescript
footer: {
  email: 'hello@marketing4effect.com',
  phone: '+234 800 000 0000',
  address: 'Abuja, Nigeria',
```

### Change a testimonial
Find in `content.ts`:
```typescript
testimonials: {
  cards: [
    { quote: '...', name: '...', title: '...' },
```

---

## Rules

1. **Only edit text inside quotes** — don't change key names or structure
2. **Keep quotes matched** — every `'` needs a closing `'`
3. **Escape apostrophes** — use `\'` inside single-quoted strings
   - Example: `'don\'t'` not `'don't'`
4. **Don't delete commas** — they separate items
5. **Don't change array brackets** `[]` or curly braces `{}`

---

## If Something Breaks

If you edit on GitHub and the site breaks:
1. Go back to the file on GitHub
2. Check for mismatched quotes or missing commas
3. Or ask the AI to fix it

The most common error is an unescaped apostrophe (`'`) inside text.


---

## Scorecard Page (`/scorecard`)

All scorecard text is in `app/content.ts` under the `scorecard` section.

### Hero Section
| Element | Location in content.ts |
|---------|----------------------|
| Badge text | `scorecard.hero.badge` |
| Headline | `scorecard.hero.headline` |
| Subtitle | `scorecard.hero.subtitle` |
| Button text | `scorecard.hero.cta` |
| Time estimate | `scorecard.hero.time` |

### Questions (12 total)
| Element | Location in content.ts |
|---------|----------------------|
| Category names | `scorecard.categories[0-3]` |
| Question text | `scorecard.questions[0-11].question` |
| Answer options | `scorecard.questions[0-11].options[0-3].text` |
| Point values | `scorecard.questions[0-11].options[0-3].points` |

### Lead Capture Form
| Element | Location in content.ts |
|---------|----------------------|
| Headline | `scorecard.leadCapture.headline` |
| Subtitle | `scorecard.leadCapture.subtitle` |
| Field labels | `scorecard.leadCapture.fields.*` |
| Industry options | `scorecard.leadCapture.industryOptions` |
| City options | `scorecard.leadCapture.cityOptions` |
| Button text | `scorecard.leadCapture.cta` |
| Privacy note | `scorecard.leadCapture.privacy` |

### Results Page
| Element | Location in content.ts |
|---------|----------------------|
| Score range labels | `scorecard.results.ranges[0-3].label` |
| Result headlines | `scorecard.results.ranges[0-3].headline` |
| Result messages | `scorecard.results.ranges[0-3].message` |
| Recommendations | `scorecard.results.ranges[0-3].recommendations` |
| CTA messages | `scorecard.results.ranges[0-3].cta` |
| CTA button text | `scorecard.results.ctaButton` |
| CTA link | `scorecard.results.ctaLink` |
| Share text | `scorecard.results.shareText` |


---

## Voice Agent Configuration

The website includes an AI voice agent widget that appears as a floating microphone button.

### Setup (Required to Activate)

1. Create an account with a voice provider:
   - **ElevenLabs** (recommended): https://elevenlabs.io — Free tier available
   - **Vapi**: https://vapi.ai — $10 free credit

2. Create a voice agent/assistant in your provider dashboard

3. Set environment variables in Vercel:
   - Go to Vercel Dashboard > Project Settings > Environment Variables
   - Add these variables:

| Variable | Value | Required |
|----------|-------|----------|
| `NEXT_PUBLIC_VOICE_PROVIDER` | `elevenlabs` or `vapi` | Yes |
| `NEXT_PUBLIC_VOICE_AGENT_ID` | Your agent/assistant ID | Yes |
| `NEXT_PUBLIC_VOICE_PUBLIC_KEY` | Your public key (Vapi only) | Vapi only |

4. Redeploy the site

### Voice Agent Text

Edit in `app/content.ts` under the `voice` section:
- `panelTitle` — Panel header text
- `greeting` — Tooltip shown on hover
- `statusMessages` — Status text during calls

### Detailed Setup Guide

See `voice-agent/SETUP_GUIDE.md` for complete provider setup instructions.

### Disabling the Voice Agent

To disable, simply remove or leave empty the `NEXT_PUBLIC_VOICE_AGENT_ID` variable in Vercel.
The widget will not render if no agent ID is configured.
