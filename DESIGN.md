# Imagine Construction — Website Design Specification

> A multi-page marketing site for **Imagine Construction, Inc.**, a Sterling, MA full-service remodeling company specializing in kitchens and bathrooms. Built for trust, craftsmanship, and conversion. Every page is engineered to push qualified visitors toward booking a free in-home consultation.

---

## 1. Project Snapshot

| Field | Value |
|---|---|
| **Client** | Imagine Construction, Inc. |
| **Niche** | Kitchen & bathroom remodels (primary), interior & exterior remodeling (secondary) |
| **Location** | Sterling, MA |
| **Service Area** | Most of Massachusetts |
| **Phone** | (978) 660-3629 |
| **Email** | imagineconstruction01@gmail.com |
| **Tagline** | *"Imagine the Change. Experience the Difference."* |
| **Positioning** | Small business, real craftsmanship, attention to detail — explicit alternative to "big-name" cookie-cutter remodelers |
| **Primary Goal** | Book free in-home consultations |
| **Secondary Goals** | Drive phone calls, build trust via portfolio + reviews, rank locally for "[kitchen/bathroom] remodel + [Sterling/Worcester/Boston/Central MA]" |
| **Stack** | Next.js 14+ (App Router), TypeScript, Tailwind CSS, Framer Motion, shadcn/ui (selectively), GoHighLevel form integration via webhook, Vercel deployment |
| **Pages** | Home, About, Services (Kitchens), Services (Bathrooms), Services (Interior & Exterior), Portfolio (Before & After), Process, Contact |
| **Image Strategy** | Use Unsplash placeholder URLs (renovation/interior photography) in dev — client photos at `/public/portfolio/{project-slug}/{before|after}-{n}.jpg` swapped pre-launch. All images via `next/image` with explicit width/height. |

---

## 2. Brand Direction

> **Update (Dec 2026): visual direction changed.** The site now follows a bold, conversion-focused local-contractor layout (modeled on fencecompanyofcolumbus.com) using Imagine's own logo colors. Live tokens are in `src/app/globals.css`: navy `ink` #0E2A47 for text and dark sections, logo orange `brass` #F7941D for CTAs (navy text on orange for contrast), logo blue `sky` #29ABE2 / `sky-deep` #147AAB for accents, and Plus Jakarta Sans for all type. Pill buttons, rounded cards, no grain overlay. Where sections 2–3 below conflict with this, this note wins.

The brief is "professional" — but professional is the floor, not the ceiling. The aesthetic direction is **"Quiet Craftsmanship"**: editorial, architectural, confident. This is *not* the typical contractor site (loud yellow CTAs, hard-sell stock-photo families, generic blue gradients, badge-spam). This is the site a design-conscious homeowner expects when they're spending $40K–$120K+ on a renovation, and it positions Imagine Construction above competitors who haven't bothered.

It also still feels human and approachable — Imagine is a small business and that's an asset, not a liability. The site should feel like sitting at a kitchen table with a craftsman who has good taste, not a sales pitch from a national franchise.

**Reference territory:** Norm Architects, Studio McGee's portfolio pages, the editorial photography of Remodelista, the typographic rigor of an Aesop site.

### Aesthetic Pillars

1. **Editorial typography** — Serif display + clean sans body. Big, confident type. Numbers (years, projects completed) treated like editorial features.
2. **Material warmth** — Warm off-whites, deep charcoal, single brass accent. No corporate blue. No Wix-default beige.
3. **Photography-forward** — Large, uncropped images of real work. The portfolio carries the site.
4. **Architectural restraint** — Generous whitespace, asymmetric grids, hairline rules instead of heavy borders. Shadows are subtle and warm, never gray-blur defaults.
5. **Tactile micro-detail** — Subtle grain texture overlay on background sections. Hover states that feel mechanical rather than springy. Cursor changes over interactive imagery.

### What to actively avoid

- ❌ Purple/blue gradients
- ❌ Centered-everything layouts
- ❌ Generic stock photography of smiling families with hard hats
- ❌ Inter, Roboto, or system-font defaults
- ❌ Glassmorphism
- ❌ Trust-badge spam in the footer (BBB logos × 6, etc.)
- ❌ Auto-playing carousels
- ❌ Yellow/orange "GET A FREE QUOTE NOW!!" CTA buttons
- ❌ Chatbot popup as the first interaction

---

## 3. Design System

### 3.1 Color Tokens

Tailwind config + CSS variables. Use semantic names; resist temptation to scatter raw hex values.

```css
:root {
  /* Foundation */
  --color-bone:        #F5F1EA;  /* primary background, warm off-white */
  --color-paper:       #FAF7F1;  /* card/elevation, slightly lighter than bone */
  --color-ink:         #1C1B18;  /* near-black, body and headlines */
  --color-graphite:    #3A3833;  /* secondary text, muted UI */
  --color-stone:       #8A847A;  /* tertiary text, captions */
  --color-hairline:    #E4DED3;  /* dividers, borders */

  /* Accent — used sparingly, with intent */
  --color-brass:       #B8864A;  /* primary CTA, link underlines, year markers */
  --color-brass-deep:  #8E6634;  /* hover state for brass */
  --color-terracotta:  #B05A3C;  /* secondary accent — portfolio detail pages only */

  /* Functional */
  --color-success:     #4F6F52;
  --color-error:       #8C3A2F;
}
```

**Distribution rule:** ~70% bone/paper, ~20% ink/graphite, ~8% hairline/stone, ~2% brass. Brass is reserved for: primary CTA buttons, the active nav indicator, link hover underlines, and number/year treatments in the portfolio. If you find yourself using brass for body text or section backgrounds, stop.

**Dark sections:** A small number of sections (homepage hero overlay, contact CTA banner) reverse to `--color-ink` background with `--color-bone` text and brass accents — this is the "weighty" treatment used for emphasis.

### 3.2 Typography

Two fonts. No more.

| Role | Font | Source | Notes |
|---|---|---|---|
| **Display / Headlines** | **Fraunces** (variable: opsz, SOFT) | Google Fonts | Higher optical size at large sizes. Italic for editorial pull-quotes and the word "Imagine". |
| **Body / UI** | **Inter Tight** | Google Fonts | Clean grotesque. Everything that isn't a headline. |

```tsx
// app/layout.tsx
import { Fraunces, Inter_Tight } from 'next/font/google';

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  axes: ['opsz', 'SOFT'],
  display: 'swap',
});

const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600'],
  display: 'swap',
});
```

#### Type Scale

| Token | Desktop | Mobile | Line height | Use |
|---|---|---|---|---|
| `display-xl` | 96px (6rem) | 56px | 0.95 | Homepage hero only |
| `display-lg` | 72px (4.5rem) | 44px | 1.0 | Page hero headlines |
| `display-md` | 56px (3.5rem) | 36px | 1.05 | Section openers |
| `display-sm` | 40px (2.5rem) | 28px | 1.1 | Subsection headlines |
| `body-lg` | 20px | 18px | 1.55 | Lede paragraphs |
| `body` | 17px | 16px | 1.6 | Default body |
| `body-sm` | 15px | 14px | 1.55 | Captions, meta |
| `eyebrow` | 12px | 11px | 1.2, +0.12em tracking, uppercase | Section eyebrows |

**Special treatments:**

- All headlines: `font-variation-settings: "opsz" 144, "SOFT" 50;` for a softer humanist feel at scale.
- The word **"Imagine"** anywhere in copy is set in **Fraunces Italic** — wordmark, hero headline, section openers. This is the brand's signature typographic move and must be consistent.
- Stat numbers (years, projects) in Fraunces, weight 400, with `font-feature-settings: "tnum" 1;` for tabular figures. Sizes 96–120px on desktop.
- Eyebrows always paired with a 24px hairline rule: `<span class="eyebrow">Our Work</span><span class="ml-3 inline-block w-6 border-t border-hairline align-middle" />`.

### 3.3 Spacing & Layout

```ts
// tailwind.config.ts
spacing: {
  'section-y':    '8rem',    // 128px — vertical section padding desktop
  'section-y-sm': '4rem',    // 64px  — mobile
  'gutter':       '1.5rem',  // 24px  — page edge mobile
  'gutter-lg':    '3rem',    // 48px  — page edge desktop
},
maxWidth: {
  'shell':  '1440px',  // outer page wrapper
  'frame':  '1200px',  // most content blocks
  'prose':  '760px',   // text-only sections (About narrative, etc.)
},
```

- **Grid:** 12-column, 24px gutter desktop / 16px mobile.
- **Asymmetry rule:** Avoid centering everything. Hero text aligns left, columns 1–7. Section headlines often offset from their body content (e.g., headline at column 2, body at columns 6–11). Hero and portfolio images periodically break the grid by extending to the viewport edge on one side.

### 3.4 Component Primitives

#### Button

Three variants. No others.

```tsx
// Primary — solid brass, used for THE CTA on each page
<Button variant="primary">
  Book a Free Consultation
</Button>
// → bg-brass text-bone, hover: bg-brass-deep + slight letter-spacing increase

// Secondary — outlined, ink
<Button variant="secondary">
  See Our Work
</Button>
// → border border-ink text-ink, hover: bg-ink text-bone

// Tertiary — text link with animated underline
<Button variant="link">
  Read more →
</Button>
// → underline grows from left on hover, brass color
```

Sizing: default is 56px tall, 32px horizontal padding, 16px text. Compact (40px tall) for in-card use only. Letter-spacing on all buttons: `0.02em`. No rounded corners — buttons are 2px radius. Arrow icons (`→`) are SVG, animate +4px on hover.

#### Card

Two variants:

- **Project card** — image fills, metadata below in 2 lines (location · year), entire card is a link with image scale 1.03 on hover (transition 600ms ease-out). No drop shadow.
- **Service card** — bone background, 1px hairline border, internal padding 32px, eyebrow + title + 2-line description + arrow CTA. Hover: border darkens to ink, arrow translates +4px.

#### Form Input

- 56px tall, no border — only a 1px bottom border in `--color-hairline`.
- On focus: bottom border becomes `--color-brass`, label floats up and shrinks.
- Error: bottom border `--color-error`, helper text below in error color.
- Placeholder text never used as a label — labels float.

### 3.5 Motion

**Library:** Framer Motion (`framer-motion`).

**Principles:**
- Use animation to reveal hierarchy, not to entertain. Each section announces itself once on scroll-in, then is still.
- Easing: prefer `[0.16, 1, 0.3, 1]` (ease-out-expo) for entrances; `[0.4, 0, 0.2, 1]` for hovers.
- Durations: micro-interactions 200ms, content reveals 600–800ms, hero reveal 1200ms.
- Reduced motion: respect `prefers-reduced-motion` — disable all transforms, keep opacity transitions only.

**Signature motion:**
- **Hero reveal** — On homepage load: background image fades in over 800ms while a vertical clip-path on the headline reveals it line-by-line with a 80ms stagger. Eyebrow fades in last.
- **Image reveal on scroll** — Portfolio images use a clip-path reveal from `inset(0 100% 0 0)` to `inset(0 0 0 0)` over 1000ms when 30% in view. Scales the image inside slightly (1.08 → 1.0) for a subtle "settle".
- **Hairline draw** — Section divider hairlines draw left-to-right on entrance (300ms).
- **Number counter** — Stat numbers count up from 0 to target on entrance (1200ms, ease-out-quart).

### 3.6 Texture & Atmosphere

A subtle 1% opacity noise/grain SVG is layered on top of all bone-colored sections via a fixed pseudo-element on `<body>`. This is non-negotiable — it's what separates this from a flat web design. Implementation: inline SVG turbulence filter as a base64 background-image on `body::before` with `pointer-events: none; position: fixed; inset: 0; z-index: 1; opacity: 0.04;`.

---

## 4. Site Architecture

### 4.1 Routes

```
/                          Home
/about                     About / story / team
/services                  Services overview (hub page)
/services/kitchens         Kitchen remodels
/services/bathrooms        Bathroom remodels
/services/remodeling       Interior & exterior remodeling
/portfolio                 Before & after gallery (the showcase page)
/portfolio/[slug]          Individual project case study
/process                   How a project unfolds (the "what to expect")
/contact                   Free consultation form
```

### 4.2 Global Navigation

**Header (sticky, transparent over hero, solid bone after 80px scroll):**

```
[Logo wordmark]                    Home   About   Services ▾   Portfolio   Process   Contact     [Phone]   [CTA →]
```

- Wordmark uses Fraunces; "Imagine" italic + "Construction" roman, separated by a 1px brass dot.
- Services dropdown: 3 items (Kitchens, Bathrooms, Interior & Exterior Remodeling) — appears as a centered dropdown panel with thumbnails on hover/focus, not a stock dropdown list.
- Right-side phone link: `(978) 660-3629` set in body font, with a small SVG phone icon. Click-to-call on mobile.
- Right-side CTA: "Book Consultation →" brass button, compact size.
- Active page indicator: 1px brass underline beneath the link.

**Mobile (< 1024px):**
- Logo left, hamburger right.
- Hamburger opens full-screen overlay (bone background) with: large stacked nav links (Fraunces 40px), phone number prominent, CTA at bottom.
- Subtle stagger entrance on overlay open.

### 4.3 Global Footer

Bone background, 1px hairline divider above, three-column layout:

- **Column 1:** Wordmark + tagline + brief positioning sentence + service area note ("Serving most of Massachusetts from Sterling, MA").
- **Column 2:** Sitemap (two stacked sub-columns).
- **Column 3:** Contact block — phone (large, Fraunces), email, "Sterling, MA", Facebook + Google Reviews link icons.

Bottom strip (1px hairline above): `© 2025 Imagine Construction, Inc.` left, "Free in-home consultations available throughout MA" right, both in `body-sm` stone color.

---

## 5. Page Specifications

### 5.1 Home (`/`)

The homepage is the primary conversion surface. Goal: in 8 seconds, communicate (1) what we do, (2) that we're craftsmen not chain remodelers, (3) here's the work, (4) here's how to start.

#### Section 1 — Hero

Full viewport height (min-height: 100vh, max 900px). Dark treatment.

- **Background:** A single hero photograph of a finished kitchen or bathroom — wide-angle, natural light, real project, no people. Treated with: 30% darken overlay + warm color grade pushed slightly. Image is positioned right, occupying ~60% of the viewport width on desktop. Left ~40% is solid `--color-ink` with a 1px brass vertical rule at the seam.
- **Eyebrow:** `Sterling, MA · Est. [Year]` — bone color, 0.12em tracking.
- **Headline:** `<span class="italic">Imagine</span> the change.<br/>Experience the difference.` — `display-xl`, bone color, line-by-line clip-path reveal.
- **Lede:** "Kitchen and bathroom remodels built by a small Massachusetts team that still believes in real craftsmanship." — body-lg, color stone (lightened version on dark), max-width 480px.
- **CTAs (paired):**
  - Primary: `Book a Free Consultation →` (brass)
  - Secondary: `See Our Work` (outlined bone)
- **Bottom-left meta strip:** A horizontal hairline rule (1px brass, 80px wide) + tiny phone number `(978) 660-3629` in body-sm. Subtle, but present.
- **Scroll cue:** A vertical 1px line at bottom-center, 40px tall, animates a `↓` glyph that descends and fades on a 2s loop.

#### Section 2 — Positioning Statement

Bone background, generous vertical padding (160px desktop). Two-column asymmetric layout.

- **Left column (cols 1–5):** Eyebrow `Our Promise`, then headline `Real craftsmanship. Real value.<br/>A remodel that lasts.` (display-md, ink). Italic *Real* on first line.
- **Right column (cols 7–12):** Body paragraph (body-lg, graphite): a tightened version of the existing site's positioning copy — "You deserve a team that cares about your project as much as you do. We're not a big-name franchise. We're a small Massachusetts business built on quality, integrity, and the kind of attention to detail you can only get from people who do the work themselves." Below, a single tertiary CTA: `Read our story →`.

#### Section 3 — Services Grid

Bone background. Eyebrow `What We Build` + headline `Kitchens, baths, and the rooms in between.` (display-md, left-aligned, cols 1–8).

Below: a 3-column grid of service cards. Card structure:

```
┌─────────────────────────────┐
│ [16:10 image, full bleed]   │
│                             │
├─────────────────────────────┤
│ 01 — Kitchens               │  ← eyebrow with 2-digit index
│                             │
│ Custom kitchen design and   │
│ installation, from layout   │
│ to final cabinetry pull.    │
│                             │
│ Explore kitchens →          │
└─────────────────────────────┘
```

Three cards:
1. **Kitchens** — links `/services/kitchens`
2. **Bathrooms** — links `/services/bathrooms`
3. **Interior & Exterior Remodeling** — links `/services/remodeling`

Hover: card border darkens, image scales subtly (1.03), arrow translates.

#### Section 4 — Featured Before & After (the "wow" moment)

Dark treatment (ink background, bone text). Full-bleed, 80px vertical padding.

- Eyebrow: `The Difference`
- Headline: `Drag the line.` (display-lg, italic on "line", bone color)
- Subhead: "Hover or drag the divider to compare. Each is a real project we built." (body-lg, stone color)
- Below: a single full-width **Before/After Slider** (see component spec §6.1) showing the most dramatic kitchen or bathroom transformation. Caption below in body-sm: project name · location · year.
- CTA below image: `See the full portfolio →` (link variant in brass).

#### Section 5 — Process Teaser

Bone. Eyebrow `How It Works`. Headline `Five steps from kitchen-table sketch to final walk-through.` (display-md).

A horizontal stepper:
```
01 Consultation  →  02 Design  →  03 Proposal  →  04 Build  →  05 Walkthrough
```
Each step: Fraunces number (large), short label, 1-line description on hover/tap. Connected by a hairline rule with brass dots at each step.

CTA: `See our full process →`.

#### Section 6 — Stats Strip

Single full-width strip on bone, 1px hairline rule top and bottom. Three stats, equally spaced:

```
[15+]                [200+]              [100%]
Years remodeling     Projects completed   MA-licensed & insured
Massachusetts homes  in central MA        small-business team
```

Numbers in Fraunces, 96px, ink. Numbers count up on scroll-in. Labels in eyebrow style below.

> **Note for build:** Confirm exact stats with client before launch. Conservative defaults shown.

#### Section 7 — Reviews / Social Proof

Paper background. Eyebrow `What Clients Say`. Two large pull-quotes side-by-side, each set in Fraunces Italic at body-lg, 30px line-height. Attribution below in body-sm: name, town, project.

Below quotes: a `Read all reviews on Google →` link.

> **Note:** Pull initial quotes from existing Google Reviews (link from the current site footer). Final quotes confirmed with client.

#### Section 8 — Final CTA Banner

Dark treatment (ink). Full-bleed. Center-aligned for emphasis only on this section.

- Headline: `Ready to *imagine* the change?` (display-lg, italic on "imagine", bone)
- Subhead: "Free in-home consultations throughout Massachusetts. No pressure, no sales pitch — just a conversation about what you want and what it'll take."
- CTA pair: `Book a Free Consultation →` (brass primary) + `Call (978) 660-3629` (outlined bone, with phone icon)

---

### 5.2 About (`/about`)

Goal: humanize the company, reinforce the small-business / craftsmanship angle, build trust before the consultation.

**Sections:**

1. **Page hero** — Eyebrow `About`, headline `A small Massachusetts crew with a long memory for detail.` (display-lg). One large landscape photo of the team or a finished project, full-bleed below the headline.
2. **The story** — Prose section, max-width 760px, body-lg. Founding story (placeholder copy with `[CLIENT FILL]` markers for: founding year, founder name, why they started, key turning points). Pull-quote breakout midway in Fraunces Italic display-md.
3. **Our values** — Three-column block: `Craftsmanship`, `Integrity`, `Local`. Each with a short paragraph. No icons — typographic-only.
4. **The team** (optional, gated on whether client provides photos) — Grid of team member cards. If photos unavailable, replace with a single landscape photo of the crew on a job site.
5. **Service area map** — A subtle SVG outline of Massachusetts with Sterling marked as a brass dot, and a soft brass radial gradient showing service coverage. Caption: "Based in Sterling, serving most of Massachusetts."
6. **CTA banner** — Same final CTA banner pattern as homepage.

---

### 5.3 Services Overview (`/services`)

Goal: orient visitor to the three service tracks and route them to the right detail page.

1. **Page hero** — Eyebrow `Services`. Headline `Build it once. Build it right.` (display-lg).
2. **Three large feature blocks**, alternating image-left / image-right, each occupying ~80vh:
   - Kitchens
   - Bathrooms
   - Interior & Exterior Remodeling

   Each block: large image on one side, eyebrow + headline + 2-paragraph description + CTA `Explore [service] →` on the other. The non-image side has generous whitespace. Brass eyebrow line + italic word in each headline.
3. **Cross-service note** — Single-line strip: "Not sure which fits? *We'll talk it through during your free consultation.*" (Fraunces Italic on the second clause.) CTA: `Book consultation →`.
4. **Final CTA banner.**

---

### 5.4 Services — Kitchens (`/services/kitchens`)

Same pattern reused for `/bathrooms` and `/remodeling` with appropriate copy/imagery.

1. **Hero** — Eyebrow `Kitchens`. Headline `The room your house revolves around.` (display-lg). Large hero photo of a finished kitchen, full-bleed right.
2. **What's included** — Two-column list of services: Custom cabinetry, Countertops (quartz, granite, butcher block), Tile and backsplash, Flooring, Lighting design, Plumbing & electrical, Appliance installation, Layout reconfiguration & wall removal. List items styled with hairline dividers between, no bullets — instead a small italic Fraunces number to the left of each.
3. **Featured project** — A single before/after slider showcasing a kitchen transformation, full-bleed dark treatment.
4. **Materials & partners** — Eyebrow `Built With`. A horizontal logo strip of supplier brands the company works with (cabinet brands, etc.) at low opacity. Stone-colored, becomes ink on hover. *(Fill with real partners — placeholders OK initially.)*
5. **Pricing reality check** — A short prose section, very direct, body-lg. Headline: `What does a kitchen cost?` Body: a paragraph that frames the honest answer — most full kitchen remodels in Central MA fall in $X–$Y range depending on scope, and "we walk through your priorities and budget during the free consultation, then put it on paper before any work begins." This is conversion gold for a high-intent visitor.
6. **Mini gallery** — 4-image staggered grid, links to full portfolio filtered for kitchens.
7. **Final CTA banner.**

> **Bathrooms page** uses identical structure with bathroom-specific service list, hero, and pricing copy.
> **Interior & Exterior Remodeling page** uses identical structure with broader service scope (additions, basements, decks, siding, etc.).

---

### 5.5 Portfolio (`/portfolio`) — *the centerpiece*

Goal: let visitors see the work in detail. This page is what closes the deal in many cases.

1. **Hero** — Eyebrow `Before & After`. Headline `Every line is a project we built.` (display-lg, italic on "every"). Subhead: "Drag the divider on any project to see the before. Click for the full case study."
2. **Filter bar** — A clean horizontal filter row: `All / Kitchens / Bathrooms / Interior / Exterior`. Active filter has brass underline. No dropdowns, no search box — just chips. Filter changes are smooth (Framer Motion `AnimatePresence` + `layout`), not page reloads.
3. **Project grid** — Variable-row grid of project cards. Each card is itself a **mini Before/After slider** (see §6.1) — visitor can drag without leaving the page. Card metadata below image: project title (Fraunces, display-sm), location · year (body-sm, stone). Cards link to full case study on click of the metadata, but the slider drag interaction does NOT trigger navigation.

   Layout pattern: rows alternate between `[2-up large]` and `[3-up smaller]` for visual variety. Every 6th card breaks to full-width with a wide aspect ratio.

4. **Lazy load:** Initial 9 projects, "Load more" button at bottom (no infinite scroll — gives the user a moment to breathe).
5. **Final CTA banner.**

---

### 5.6 Portfolio Detail (`/portfolio/[slug]`)

Goal: provide a complete case study for a single project.

1. **Page hero** — Project title (display-lg). Eyebrow above with location · year · scope. Below: a single full-bleed before/after slider, large.
2. **The brief** — 2-column: left has small project metadata table (Scope, Duration, Materials, Square footage). Right has prose paragraph: what the homeowner wanted, the constraints, the approach.
3. **The transformation** — Series of additional before/after sliders (typically 2–4) showing different angles or rooms.
4. **Detail gallery** — Standard image grid of finished-only photos showing details (hardware, tile patterns, lighting, etc.). 6–12 images.
5. **Client quote** — If available, a large pull-quote in Fraunces Italic.
6. **Adjacent projects** — "More like this" — 3 thumbnails of related projects.
7. **Final CTA banner.**

---

### 5.7 Process (`/process`)

Goal: reduce anxiety. Most homeowners haven't done a major remodel before. Showing them what happens, in order, is a major trust-builder.

1. **Page hero** — Eyebrow `Process`. Headline `What happens between "let's talk" and "welcome home."` (display-lg).
2. **The five steps** — A long vertical layout, alternating image-left/right. Each step:
   - Large Fraunces number (e.g., "01") in brass at 120px
   - Step name (display-md)
   - 2–3 paragraph description
   - "What you'll do" / "What we'll do" mini-list
   - Supporting photo

   Steps:
   1. **Consultation** — free, in-home, 60–90 min.
   2. **Design** — measurements, layout, material samples.
   3. **Proposal** — fixed scope, fixed price, written contract.
   4. **Build** — daily site cleanliness, weekly check-ins, photo updates.
   5. **Walkthrough** — punch list, warranty, follow-up at 30/90 days.

3. **FAQ accordion** — Standard accordion, hairline dividers, brass `+` that rotates to `×` on expand. ~8 common questions.
4. **Final CTA banner.**

---

### 5.8 Contact (`/contact`)

Goal: reduce friction for the consultation booking.

1. **Hero** — Eyebrow `Contact`. Headline `Let's talk about your project.` (display-lg). Subhead: "Free in-home consultations throughout Massachusetts. We'll come to you, take measurements, and talk through what's possible — at no cost and with no obligation."
2. **Two-column layout:**

   **Left column (cols 1–5):** Contact methods, large and clean.
   - **Phone** — `(978) 660-3629` set in Fraunces display-sm. Tap-to-call on mobile. Below: "Mon–Sat, 7am–6pm".
   - **Email** — `imagineconstruction01@gmail.com` (body-lg, brass on hover, mailto link).
   - **Address** — "Sterling, MA" (body-lg).
   - **Service area** — Body paragraph noting MA-wide coverage with the same SVG MA outline graphic from the About page.
   - **Social** — Facebook icon, Google Reviews icon.

   **Right column (cols 7–12):** The consultation form.

3. **Form fields:**
   - Full name *
   - Phone *
   - Email *
   - Town/city *
   - Project type * (radio chips: Kitchen / Bathroom / Interior / Exterior / Not sure yet)
   - Estimated timeline (select: Within 1 month / 1–3 months / 3–6 months / 6+ months / Just exploring)
   - Estimated budget (select with ranges, with "Not sure" as default)
   - Tell us about your project (textarea, optional)
   - Submit button: `Request my free consultation →` (primary, full-width)

4. **Form behavior:**
   - Submit POSTs to GoHighLevel webhook (env var `NEXT_PUBLIC_GHL_WEBHOOK_URL`).
   - On success: form replaced with a confirmation block — large Fraunces "Thank you." + "We'll call you within one business day to confirm your consultation." + a `Back to home` link.
   - On error: helper text below submit, friendly tone.
   - Honeypot field (`hidden_company_field`) for spam.
   - All validation client-side first (zod schema), server-side validation in the route handler.

5. **No final CTA banner on this page** — the form *is* the CTA.

---

## 6. Custom Components

### 6.1 Before/After Slider — `<BeforeAfterSlider />`

The signature interaction of the site. **Must feel premium.** No janky mouse-jitter, no sudden jumps.

#### Behavior

- Two images stacked, identical dimensions. "After" is the base layer. "Before" is on top, clipped via `clip-path: inset(0 [position]% 0 0)` so the right side reveals the after image as the divider drags right.
- Vertical divider line: 2px brass, full-height, with a circular handle (40px diameter, bone background, 2px brass border, brass `↔` icon centered).
- Default initial position: 50%.
- **Drag interaction:** mousedown / touchstart on handle (or anywhere on image) → captures pointer, moves divider with cursor. `cursor: ew-resize` while dragging.
- **Hover-to-preview (desktop only):** if visitor hovers over the image without clicking, the divider follows the cursor smoothly with a small lerp (smoothing factor 0.15) so it feels weighted, not snappy. On mouse leave, it eases back to the last drag position over 600ms.
- **Touch:** drag works directly on the image. Larger handle on mobile (56px).
- **Keyboard:** when handle is focused, arrow keys move divider in 5% increments, Home/End jump to 0% / 100%. ARIA: `role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow={position}`.
- **Labels:** "Before" label top-left over before image (small, eyebrow style, bone with semi-transparent ink background pill). "After" label top-right over after image, same treatment. Labels fade as they're "pushed off" by the divider — at <15% the "Before" label fades out, at >85% the "After" label fades out.
- **Accessibility:** images have proper alt text including project name. Component announces position changes via `aria-live="polite"` (throttled).

#### Props

```ts
interface BeforeAfterSliderProps {
  beforeImage: { src: string; alt: string; width: number; height: number };
  afterImage:  { src: string; alt: string; width: number; height: number };
  initialPosition?: number;       // 0–100, default 50
  aspectRatio?: string;           // e.g. "16/10" — required for layout
  caption?: string;               // optional caption rendered below
  hoverFollow?: boolean;          // default true
  className?: string;
}
```

#### Implementation notes

- Use Framer Motion `useMotionValue` + `useSpring` for the smoothed position.
- Store the "committed" position in a ref so the spring can ease back to it on mouseleave.
- Use `next/image` with `priority` only for the first slider above the fold; lazy load all others.
- Both images must be exactly the same dimensions and aspect ratio. Document this in the component's JSDoc.
- File: `components/BeforeAfterSlider.tsx`.

### 6.2 `<ProjectCard />`

Wraps `<BeforeAfterSlider />` for grid use. Adds metadata strip below and makes the metadata clickable (links to detail page) without interfering with slider drag. Use `pointer-events: none` strategically on the metadata's parent and `pointer-events: auto` on the link element only.

### 6.3 `<StatCounter />`

Single stat with count-up animation. Triggered by `useInView` from Framer Motion. Counts from 0 to target over 1200ms with `easeOutQuart`. Includes optional `+` or `%` suffix.

### 6.4 `<SectionEyebrow />`

The eyebrow + hairline rule pattern, reused everywhere. One component, used consistently.

### 6.5 `<CTABanner />`

The dark final-CTA banner pattern reused at the bottom of most pages. Props: `headline`, `subhead`, optional override of CTAs.

---

## 7. SEO & Local Performance

### 7.1 Metadata

Every page exports proper `metadata` from Next.js App Router. Templates:

- **Home title:** `Imagine Construction | Kitchen & Bathroom Remodeling in Sterling, MA`
- **Home description:** `Full-service kitchen and bathroom remodels by a small Massachusetts team built on real craftsmanship. Free in-home consultations throughout MA. Call (978) 660-3629.`
- **Service pages:** `[Service] Remodeling in Central Massachusetts | Imagine Construction`
- **Portfolio:** `Before & After Remodels | Imagine Construction`

### 7.2 Schema.org JSON-LD

Inject structured data on the homepage and contact page:

- `LocalBusiness` (or `GeneralContractor`) schema with name, address, phone, email, priceRange, areaServed (Massachusetts), geo coordinates of Sterling MA.
- `BreadcrumbList` on inner pages.
- `Service` schema for each service page (Kitchens, Bathrooms, Remodeling).
- `AggregateRating` if Google reviews are pulled in.

### 7.3 Local SEO

- Footer NAP (Name, Address, Phone) consistent and present on every page.
- Service area pages later (out of scope for v1, but the architecture should support `/service-areas/[city]` for cities like Worcester, Leominster, Concord, etc.).
- All images have descriptive alt text including project type and town when known.
- `sitemap.xml` and `robots.txt` generated by Next.js conventions.

### 7.4 Performance Targets

- LCP < 2.0s on 4G, mobile.
- CLS < 0.05 (every image has explicit dimensions).
- TBT < 100ms.
- Hero image: priority load, AVIF/WebP via `next/image`, sized to viewport width buckets.
- Fonts: `display: swap`, preload Fraunces variable file.

---

## 8. Forms, Tracking & Analytics

### 8.1 Consultation Form

- Submits to GoHighLevel webhook (env: `NEXT_PUBLIC_GHL_WEBHOOK_URL`).
- Server-side route handler at `/api/consultation` — validates with zod, posts to GHL, returns JSON response.
- On submit: trigger a `gtag` event `generate_lead` with form metadata (no PII) for GA4.
- Optional: Meta Pixel `Lead` event if client runs Facebook ads.

### 8.2 Phone Number Tracking

- Phone numbers are wrapped in a `<PhoneLink>` component that fires a `gtag` event `phone_call_click` on click before opening tel:.
- Consider CallRail or similar dynamic-number-insertion later — out of scope for v1.

### 8.3 Analytics

- Google Analytics 4 via Next.js Script component, `strategy="afterInteractive"`.
- Cookie banner: minimal, GDPR-style — small bottom bar in bone, accept/decline only, no preference modal needed for a single GA4 implementation.

---

## 9. Accessibility

- WCAG 2.1 AA target.
- Color contrast: ink on bone tested ≥ 12:1; brass on bone tested ≥ 4.5:1 for text use; if it fails, brass is restricted to non-text (rules, dots) and CTA buttons (which use bone text on brass — verify).
- All interactive elements reachable by keyboard, with visible focus states (2px brass outline, 2px offset).
- Skip-to-content link.
- Form labels properly associated; errors announced via `aria-live`.
- Before/after slider keyboard-controllable as specified in §6.1.
- All animations respect `prefers-reduced-motion`.

---

## 10. Build Order (Recommended)

For Claude Code execution, build in this order to maximize visible progress and de-risk the slider component early:

1. **Project setup** — Next.js + TS + Tailwind + Framer Motion. Install fonts. Set up Tailwind config with all tokens from §3.
2. **Global components** — Header, Footer, `<SectionEyebrow />`, `<Button />` variants, body grain texture.
3. **`<BeforeAfterSlider />`** — Build and test in isolation on a `/dev/slider` route. Get the drag interaction *right* before going further.
4. **Home page** — Build top-to-bottom. Use Unsplash placeholder images.
5. **Portfolio page + slider grid** — Highest-risk content page after the slider itself.
6. **Service pages (Kitchens template, then duplicate)**.
7. **About, Process, Contact**.
8. **Portfolio detail template**.
9. **SEO metadata, JSON-LD, sitemap**.
10. **Form integration with GHL webhook**.
11. **Polish pass** — motion timing review, mobile breakpoint review, accessibility audit, Lighthouse run.

---

## 11. Content & Asset Checklist (for client)

Items needed from Imagine Construction before launch:

- [ ] Final founding year and any "years in business" stat
- [ ] Total projects completed (approximate is fine)
- [ ] License & insurance details
- [ ] 6–12 finished projects with: project name, location (town), year, scope summary, before photos, after photos (matched angles!)
- [ ] Team photo and/or individual headshots if including team section
- [ ] 3–5 best Google review excerpts with permission to publish
- [ ] Logos of cabinet/material partners they work with
- [ ] Social media handles (Facebook confirmed, others?)
- [ ] Service area towns to highlight
- [ ] Confirm price ranges to publish on service pages (or instruction to omit)
- [ ] Final approval on tagline placement and "Imagine the Change. Experience the Difference." usage

---

## 12. Out of Scope (v1)

- Blog / content marketing system
- Online scheduling (e.g. Calendly embed) — phone + form is enough for v1
- Live chat
- Multi-language
- City-specific landing pages (planned for v2 — architecture supports this)
- E-commerce / financing calculator
- Customer login / project portal

---

*End of specification.*