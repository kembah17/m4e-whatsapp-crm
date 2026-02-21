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
