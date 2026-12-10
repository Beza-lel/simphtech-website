# Simph Tech Website Audit

**Date:** 2026-11-20  
**Live site:** https://simphtech.com  
**Stack:** Next.js (App Router), deployed on Vercel  

---

## Site Structure

| Page | URL | Status |
|------|-----|--------|
| Home | `/` | Live |
| Projects | `/projects` | Live (client-rendered grid) |
| Services | `/services` | Live |
| Contact | `/contact` | Live |
| About | `/about` | **404 — does not exist** |
| Blog | `/blog` | **404 — does not exist** |

**Navigation (header):** Projects · Services · "Get in touch" (CTA button) · Theme toggle · Mobile hamburger  
**Footer:** Quick Links (Home, Projects, Services, Contact Us) · 11 services list · Socials (Instagram, Facebook, Twitter/X, LinkedIn) · "Get in touch" + "Copy email"

---

## Design Tokens (current site)

| Token | Value |
|-------|-------|
| **Primary font** | Work Sans (variable, 100–900) |
| **Display font** | Yanone Kaffeesatz (variable, 200–700) — appears on the animated hero text rotation |
| **Body size** | 16px / 24px line-height |
| **H1 hero** | 100px, weight 700, Work Sans |
| **H2 subtitle** | 24px, weight 300 |
| **H2 section** | 48px, weight 400 |
| **Accent (purple)** | `#5E0FBA` / `rgb(94, 15, 186)` — used on CTA buttons, focus rings |
| **Background (dark)** | `#111111` |
| **Foreground (dark)** | `#F1F1F1` |
| **Muted text** | `#8D8D8D` |
| **Card bg** | `#191919` (semi-transparent) |
| **Surface** | `#1A1A1A` |
| **Footer bg** | `#0F0F0E` |
| **Nav bg** | `#111111` |
| **Border** | `#1A1A1A` (dark), `#626262` (outline) |
| **Button radius** | 6px |
| **Green scrim** | `linear-gradient(180deg, transparent, #06351F)` on media overlays (homepage) |
| **Dark scrim** | `linear-gradient(180deg, transparent, #000)` on media overlays (dark mode) |
| **Light mode** | Exists (toggle present): bg `#F1F1F1`, fg `#1A1A1A` |
| **Color scheme** | Class-toggled `.dark` on `<html>` |

---

## Client Logo Strip (9 clients)

MykroGrid · RABUS Renewable Energies · Enived Air · New Hampshire Capital Energy Finance Advisory · ARCAZA GROUP · ARISTEIA PROPERTIES LTD. · Bristeg Co · OKO OBA CLEAN ENERGY LIMITED · Resilient Communities Building Initiative

---

## Case Studies (6 projects on /projects)

| Client | Tagline | Has detail page? |
|--------|---------|-----------------|
| Urabus Renewable Energies | "Driving Africa's clean energy future" | Modal overlay |
| Arcaza Group | "Building a legacy brand across multiple industries" | Modal overlay |
| Mykrogrid Solutions | "Revolutionizing energy access across Nigeria" | Modal overlay |
| Aristeia Properties | "Transforming land into thriving communities with excellence" | Modal overlay |
| Enived Air | "Designing a New Standard for Modern Air Travel" | Modal overlay |
| Bristeg Co | "Building a Brand Designed to Accelerate Growth" | Modal overlay |

**Case study modal structure (Urabus example):**
- Logo + industry badge ("Renewable Energy Company")
- Brand logo display
- Heading + subheading
- "The Peculiar Challenge" section (1 paragraph)
- "Brand Objective" section (2 paragraphs + bullet list)
- "The Logo" section (1 paragraph)
- Metadata sidebar: Industry, Country, Year, Scope of Work, website link
- "Read more" button (loads more content)
- Image gallery (~30 mockup images)
- Testimonial with photo, name, and title

---

## Audit Checklist

### 1. Case studies are hard to find from the nav
**✅ CONFIRMED**  
The nav has "Projects" (not "Work" or "Case Studies"). Projects page is a grid of thumbnails that open as **modal overlays**, not dedicated pages. There is no way to link directly to a case study or share one — they don't have URLs. The modal has no back/forward browser navigation.

### 2. Case studies are text-heavy and lack visuals, metrics, and testimonials
**⚠️ PARTIALLY CONFIRMED**  
- **Visuals:** Actually strong — Urabus has ~30 high-quality mockup images (billboards, business cards, website screenshots, apparel, etc.)
- **Text-heavy:** Yes — the narrative sections are paragraph-heavy with no scannable structure (no stats bar, no short "at-a-glance" block)
- **Metrics:** **Confirmed missing** — zero quantitative results (no "X% increase", no timelines, no measurable outcomes)
- **Testimonials:** One testimonial found (Urabus has a quote from Adeola Adeyemi). Unclear if other case studies have testimonials

### 3. No clear one-line value proposition above the fold
**✅ CONFIRMED**  
The hero reads:  
> "This is Simph Tech."  
> "Where brands come to"  
> **"Communicate Clearly"** (animated, rotating text)  

This is atmospheric but not a value proposition. It doesn't answer "what do you do" or "why should I hire you." The sub-copy ("strategic design, creative direction, digital solutions, and practical technology training") is a list of services, not an outcome.

### 4. Project thumbnails have no context
**✅ CONFIRMED**  
Each project card shows: a large image, the client name, and a one-line tagline (e.g., "Driving Africa's clean energy future"). There are:
- No service tags (branding? web? both?)
- No industry labels
- No outcome or result snippet
- No hover preview

The thumbnails are visually appealing but give no reason to click beyond curiosity.

### 5. Services navigation is complicated
**⚠️ PARTIALLY CONFIRMED**  
The services page is actually simple — a flat list of 6 service categories with descriptions. However:
- **No sub-pages** for individual services — they're all on one scrolling page
- **No link from service → relevant case studies**
- The footer lists 11 different services (Brand Strategy, Brand Design, UX/UI Design, Packaging Design, Motion Design, Web Design, Landing Pages, Marketing Materials, Web Development, Startup Branding, Practical Training) which don't map cleanly to the 6 categories on the services page
- **No pricing signals** or "what's included" — just descriptions
- The services page has **no CTA** except the header "Get in touch" button

### 6. Mobile responsiveness and page speed
**⚠️ ISSUES FOUND**

**Mobile:**
- Layout is responsive and doesn't break
- Navigation collapses to hamburger
- **Critical: The animated "Communicate Clearly" text is invisible on mobile** — leaves a large blank gap in the hero
- Touch targets appear adequate

**Performance (measured in-browser):**
- DOM Content Loaded: ~1,013ms
- Full load: ~1,786ms
- First byte: ~415ms (decent)
- 27 resources, 13 JS files, 1 CSS file
- Uses `next/image` for optimization
- **Client-side rendered projects page** — content is not in the HTML (bad for SEO, bad for perceived load time)
- No visible Lighthouse score, but initial load feels sluggish due to animations

### 7. Contact form friction
**✅ CONFIRMED — high friction**  
The form has **7 fields** plus a consent checkbox:
1. Name
2. Brand name
3. Phone (with Nigerian country code +234 pre-selected)
4. Email
5. "What do you need help with" (multi-select dropdown)
6. "What's your project budget range" (dropdown)
7. "Tell us more about your idea" (textarea)
8. Privacy policy consent checkbox

**Issues:**
- 7 fields is excessive for a first-touch inquiry form
- Budget range dropdown may scare away early-stage inquiries
- Phone field defaults to Nigeria (+234), which is fine for the target market but not for international leads
- The form is below the fold — you have to scroll past the intro text
- Alternative contact methods (email copy, "Book now") are present but above the fold, disconnected from the form

**Positives:**
- "Book now" scheduling link exists
- Email is copyable
- 24-hour response promise

### 8. Social proof: client logos and testimonials
**⚠️ MIXED**  
- **Client logos:** ✅ Present — 9 client logos in a marquee strip on both the homepage and services page
- **Testimonials:** ⚠️ Minimal — found only 1 testimonial (Adeola Adeyemi from Urabus) buried inside a case study modal. No testimonials on the homepage. No testimonials on the services page. No dedicated social proof section anywhere accessible
- **No stats or metrics** anywhere on the site (e.g., "50+ projects delivered", "9 industries served")

### 9. Accessibility (WCAG 2.2 AA)
**⚠️ ISSUES FOUND**

| Check | Status |
|-------|--------|
| Alt text on images | ✅ All images have alt text |
| Color contrast (muted text) | ✅ 5.69:1 ratio — passes AA |
| Color contrast (purple on dark) | ⚠️ `#5E0FBA` on `#111` = needs checking for smaller text |
| Heading hierarchy | ❌ **Broken** — H2 appears before H1 on homepage |
| Skip-to-main link | ❌ **Missing** |
| Form labels | ✅ Inputs appear labeled |
| Keyboard navigation | ⚠️ Not fully tested — modal trapping unclear |
| Focus indicators | ⚠️ Uses `--color-ring: #5E0FBA` — may be hard to see on dark bg |
| Landmarks | ⚠️ Only 3 landmarks (nav, main, footer) — no header element |
| `prefers-reduced-motion` | ⚠️ Not tested — the animated hero text likely doesn't respect it |

---

## New Findings (not in original checklist)

### 10. No About page
The `/about` route returns 404. There is no "About" link in the nav or footer. The only self-description is a one-line footer blurb. For an agency, missing an About page is a significant trust gap.

### 11. No Blog
The `/blog` route returns 404. No content marketing presence.

### 12. Case studies open in modals, not pages
Case studies are **modal overlays** on the `/projects` page, not standalone routes. This means:
- **No shareable URLs** for individual case studies
- **No SEO indexing** of case study content
- **No browser back button** support
- The modal content is client-side rendered — not crawlable
- **No "next case study" navigation** — user must close and pick another

### 13. No homepage featured work
The homepage does **not** show any featured case studies or work examples. After the hero, it goes: logo strip → hero video/image → then nothing project-related until the footer. The mid-page section ("We Design With You, Not Just For You") is about process, not proof.

### 14. Services page has no CTA per service
Each service category has a description but no "See our work in X" or "Get a quote for X" link. The only CTA is the global header button.

### 15. Hero video/play button
There's a play button icon on the homepage hero image but it's unclear if there's actually a video behind it, or what it links to. If there's a showreel, it's not obvious.

### 16. Duplicate footer markup
The footer is rendered twice in the DOM — once for desktop and once for mobile layout. This is a minor code quality issue.

---

## Summary of Priority Issues

| Priority | Issue | Impact |
|----------|-------|--------|
| 🔴 High | Case studies in modals, no URLs, no SEO | Discoverability, shareability, SEO |
| 🔴 High | No value proposition above the fold | Conversion — visitors don't know what you do |
| 🔴 High | Animated hero text invisible on mobile | Broken UX on primary device |
| 🟡 Medium | No featured work on homepage | No proof before the fold |
| 🟡 Medium | 7-field contact form | Conversion friction |
| 🟡 Medium | No About page | Trust gap for agency |
| 🟡 Medium | No metrics or results in case studies | Proof of impact |
| 🟡 Medium | Broken heading hierarchy (H2 before H1) | Accessibility, SEO |
| 🟡 Medium | No skip-to-main link | Accessibility |
| 🟡 Medium | Projects page is client-rendered | SEO — content not crawlable |
| 🟢 Low | Footer services don't match service categories | Consistency |
| 🟢 Low | No blog | Content marketing |
| 🟢 Low | Duplicate footer DOM | Code quality |

---

## Recommendation

The site looks polished and the case study imagery is genuinely strong. The core problems are structural: case studies locked in modals with no URLs, no scannable metrics or results, a hero that doesn't sell, and too much friction on the contact form. The redesign should unlock the case studies into proper pages, lead with outcomes, and get visitors to "Book a call" in fewer steps.
