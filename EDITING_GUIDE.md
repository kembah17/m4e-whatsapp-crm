# Marketing4Effect Website — Content Editing Guide

> **Last updated:** 2026-02-19 | **Website version:** v8

This guide shows you exactly where every piece of text lives so you can edit it yourself.

---

## How to Edit (3 Options)

### Option 1: Edit on GitHub (Easiest — No Software Needed)
1. Go to https://github.com/kembah17/marketing4effect
2. Navigate to the file you want to edit
3. Click the **pencil icon** (Edit this file)
4. Make your changes
5. Click **"Commit changes"**
6. If connected to Vercel, your site updates automatically in ~30 seconds

### Option 2: Ask Me
Just tell me what text to change and where. Example:
> "Change the hero tagline to: We Build Your Online Presence"

I will update the file, rebuild, verify, and push to GitHub.

### Option 3: Clone and Edit Locally
```bash
git clone https://github.com/kembah17/marketing4effect.git
cd marketing4effect
# Edit files with any text editor (VS Code, Notepad++, etc.)
git add -A && git commit -m "Updated copy" && git push
```

---

## Content Map — What to Edit and Where

All website files are in the `website/` folder.

---

### HEADER (appears on every page)
**File:** `components/Header.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Logo text | `Marketing` and `4Effect` | Marketing4Effect |
| Nav links | `href="/services"` etc. | Home, Services, Pricing, About, Contact |
| CTA button | `Book a Strategy Call` | Book a Strategy Call |

---

### FOOTER (appears on every page)
**File:** `components/Footer.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Tagline | `We make businesses that need you` | We make businesses that need you, know you. |
| Description | `Simple, effective, measurable` | Simple, effective, measurable online marketing that scales. |
| Process links | `Know Your Market` etc. | Know Your Market, Build Your Presence, Get Customers, Grow Every Month |
| Company links | `About Us`, `Pricing`, `Contact` | About Us, Pricing, Contact |
| Location | `Lagos, Nigeria` | Lagos, Nigeria |
| Email | `hello@marketing4effect.com` | hello@marketing4effect.com |
| Copyright | `2026 Marketing4Effect` | 2026 Marketing4Effect. All rights reserved. |

---

### HOME PAGE
**File:** `app/page.tsx`

#### Hero Section
| What | Look for | Current text |
|------|----------|--------------|
| Label | `ONLINE MARKETING AGENCY` | ONLINE MARKETING AGENCY |
| Main headline | `We Make Businesses` | We Make Businesses That Need You, Know You |
| Subtext | `Simple, effective, measurable` | Simple, effective, measurable online marketing that scales. From your first strategy session to your first customers in 60 days. |
| Button 1 | `Book a Strategy Call` | Book a Strategy Call |
| Button 2 | `See How It Works` | See How It Works |

#### "What We Do" Section
| What | Look for | Current text |
|------|----------|--------------|
| Section label | `WHAT WE DO` | WHAT WE DO |
| Heading | `Marketing That Gets You Customers` | Marketing That Gets You Customers |
| Description | `We do not do marketing for the sake` | We do not do marketing for the sake of it... |
| 3 feature cards | `We Learn Your Business` | We Learn Your Business / We Build What Works / We Bring You Customers |

#### "How It Works" Section
| What | Look for | Current text |
|------|----------|--------------|
| Section label | `HOW IT WORKS` | HOW IT WORKS |
| Heading | `Four Steps to More Customers` | Four Steps to More Customers |
| 4 step cards | `Know Your Market` | Know Your Market / Build Your Presence / Get Customers / Grow Every Month |

#### Testimonials Section
| What | Look for | Current text |
|------|----------|--------------|
| Section label | `WHAT OUR CLIENTS SAY` | WHAT OUR CLIENTS SAY |
| Heading | `Results That Speak` | Results That Speak for Themselves |
| Testimonial 1 | `Adebayo O.` | "Before Marketing4Effect, we were invisible online..." |
| Testimonial 2 | `Chioma N.` | "What I love is the simplicity..." |
| Testimonial 3 | `Emeka A.` | "We tried two agencies before..." |

#### CTA Section
| What | Look for | Current text |
|------|----------|--------------|
| Heading | `Ready to Get More Customers` | Ready to Get More Customers? |
| Description | `Tell us about your business` | Tell us about your business and goals... |
| 3 bullet points | `Free 30-minute` | Free 30-minute strategy call / No obligation, no pressure / Custom plan for your business |
| Form heading | `Let Us Talk` | Let Us Talk |
| Button | `Book My Free Strategy Call` | Book My Free Strategy Call |

---

### SERVICES PAGE
**File:** `app/services/page.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Hero heading | `A Clear Process That Gets Results` | A Clear Process That Gets Results |
| Hero subtext | `No mystery. No jargon.` | No mystery. No jargon. Four clear steps... |
| Phase 1 title | `Know Your Market` | Know Your Market |
| Phase 1 timeline | `8-12 days` | 8-12 days |
| Phase 2 title | `Build Your Presence` | Build Your Presence |
| Phase 2 timeline | `2-3 weeks` | 2-3 weeks |
| Phase 3 title | `Get Customers` | Get Customers |
| Phase 3 label | `Ongoing` | Ongoing |
| Phase 4 title | `Grow Every Month` | Grow Every Month |
| Phase 4 label | `Monthly` | Monthly |
| CTA heading | `Ready to Start?` | Ready to Start? |

Each phase has a description, "The Result" box, and "What is included" checklist — all editable in the same file.

---

### PRICING PAGE
**File:** `app/pricing/page.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Heading | `Clear Pricing. No Surprises.` | Clear Pricing. No Surprises. |
| Phase 1 price | `$2,500` | $2,500 |
| Phase 2 price | `$3,500` | $3,500 |
| Phase 3 price | `$3,200` | $3,200/month |
| Unicorn heading | `Pay Less Upfront. Share the Results.` | Pay Less Upfront. Share the Results. |
| Unicorn price | `$3,000` | $3,000 one-time strategy and setup fee |
| FAQ questions | `Do I have to buy all four phases?` | 5 FAQ items |

---

### ABOUT PAGE
**File:** `app/about/page.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Heading | `Marketing That Makes Sense` | Marketing That Makes Sense |
| Hero subtext | `We started Marketing4Effect because` | We started Marketing4Effect because too many businesses... |
| "Why We Exist" | `Why We Exist` | Full story section |
| 4 promise cards | `Plain English Only` | Plain English Only / Results You Can Count / Your Success Is Our Success / No Lock-In Contracts |
| "Is This You?" | `Is This You?` | 5 qualification statements |

---

### CONTACT PAGE
**File:** `app/contact/page.tsx`

| What | Look for | Current text |
|------|----------|--------------|
| Heading | `Let Us Talk About Your Business` | Let Us Talk About Your Business |
| Subtext | `Book a free 30-minute` | Book a free 30-minute strategy call... |
| Email | `hello@marketing4effect.com` | hello@marketing4effect.com |
| Location | `Lagos, Nigeria` | Lagos, Nigeria |
| Hours | `Monday - Friday: 9am - 6pm WAT` | Monday - Friday: 9am - 6pm WAT |
| Form fields | First Name, Last Name, Email, Phone, Company, Dropdown, Message | All editable |
| Button | `Book My Free Strategy Call` | Book My Free Strategy Call |
| "What Happens Next?" | 4 steps | Review message → Schedule call → Discuss goals → Honest assessment |

---

### BRAND COLORS
**File:** `tailwind.config.ts`

| Color | Current value | Used for |
|-------|--------------|----------|
| Primary (Indigo) | `#4F46E5` | Buttons, links, accents |
| Violet | `#9E46E5` | Secondary accents |
| Gold | `#D4940A` | Highlights, badges |
| Dark background | `#0F0B2E` | Hero sections |

---

### FONTS
**File:** `app/layout.tsx`

| Font | Current | Used for |
|------|---------|----------|
| Heading font | Playfair Display | All headings (h1, h2, h3) |
| Body font | Source Sans 3 | All body text, buttons, nav |

---

## Quick Reference: File Locations

| Page | File path |
|------|-----------|
| Homepage | `website/app/page.tsx` |
| Services | `website/app/services/page.tsx` |
| Pricing | `website/app/pricing/page.tsx` |
| About | `website/app/about/page.tsx` |
| Contact | `website/app/contact/page.tsx` |
| Header | `website/components/Header.tsx` |
| Footer | `website/components/Footer.tsx` |
| Animations | `website/components/ScrollReveal.tsx` |
| Colors | `website/tailwind.config.ts` |
| Fonts/SEO | `website/app/layout.tsx` |
| Global styles | `website/app/globals.css` |

---

## Tips

- **Text is in quotes** — look for text between `"` or `'' marks
- **Do not delete HTML tags** — only change the text between `>` and `<`
- **Test before pushing** — if editing on GitHub, Vercel will show build errors if something breaks
- **Ask me for help** — if unsure about any edit, just describe what you want changed
