# Deepika Makeover

> **Bridal & Editorial Makeup Atelier — Delhi NCR**
>
> Skin-first bridal HD, airbrush, sangeet, party, editorial makeup, hair styling, and garment draping calibrated for real skin texture, Delhi natural light, warm ballroom chandeliers, and photography flash.

**Live Preview (GitHub Pages):** [rana-kushagr.github.io/deepika-makeover](https://rana-kushagr.github.io/deepika-makeover/)

---

## Key Features

- **2D Interactive Vanity & Skin Undertone Preview (`HeroPaletteStudy`)**
  Switch between four signature finish moods (*Bridal Velvet*, *Luminous Dew*, *Sangeet Bronze*, *Editorial Plum*) layered over three curated skin tones (*Warm Golden `#D8A984`*, *Neutral Wheat `#C99472`*, *Rich Caramel `#8D593E`*) with `prefers-reduced-motion` support.
- **Six Tabbed Makeup Disciplines & Sticky Summary (`DisciplinesSection`)**
  Explore full skin preparation, makeup finish, and scope deliverables across *Bridal & Wedding*, *Engagement & Sangeet*, *Party & Family*, *Editorial & Shoots*, *Hair & Draping*, and *Pre-Bridal Trials*, accompanied by a desktop sticky palette and timing ledger.
- **Multi-Look Chair Time Calculator (`ChairTimeCalculator`)**
  Estimate combined studio or venue chair time for a lead look plus up to 20 family/party looks with `tabular-nums` alignment and direct transfer into the consultation composer.
- **Lighting & Hygiene Calibration (`CraftAtelierSection`)**
  Inspect formulation adjustments under *Daylight Mandap*, *Warm Ballroom*, and *Studio Flash* alongside single-use tool and sanitation standards.
- **Pre-Event Skin & Hair Prep Planner (`PrepPlannerSection`)**
  Enter a target event date (with past-date rejection) to calculate 4-week, 1-week, 48-hour, and event-morning milestones persisted locally in `localStorage`.
- **Client-Side Consultation Brief Builder (`BookingBriefSection`)**
  Generate a formatted look-plan message with live preview, one-click clipboard copy (`aria-live="polite"`), `.txt` download, and automatic WhatsApp (`wa.me`) prefill once `whatsappNumber` is configured.
- **Editorial Polish & Mobile Comfort**
  Warm silk-paper grain texture, blended botanical rose accents (`public/rose-branch.jpg`), `16px+` inputs to avoid mobile Safari zoom, `>= 44x44px` touch targets, and WCAG 2.2 AA semantics verified with `axe-core`.

---

## Editorial Palette & Typography

| Role | Token | Value |
| --- | --- | --- |
| Primary Canvas | `--color-canvas` | `#FAF6F2` (Silk Ivory) |
| Alternating Band | `--color-surface-ivory` | `#F2EAE3` (Soft Linen) |
| Card Surface | `--color-surface` | `#FFFFFF` |
| Dark Surface | `--color-surface-ink` | `#23191B` (Deep Espresso) |
| Primary Action | `--color-primary` | `#6E2B3A` (Deep Rosewood) |
| Light Accent | `--color-accent-brass` | `#8C6239` (Antique Bronze) |
| Dark Gold Accent | `--color-text-gold-on-dark` | `#D4AF7A` (Champagne Gold) |
| Hairline Border | `--color-border` | `#E3D7CE` |
| Display Type | `--font-display` | `Cormorant Garamond` (self-hosted) |
| Body & UI Type | `--font-sans` | `Inter` (self-hosted) |

---

## Routes

| Path | Page |
| --- | --- |
| `/` | Atelier Home (interactive vanity, service menu, chair calculator, prep planner, look-plan builder) |
| `/services` | Filterable Makeup Services Directory (`Bridal & Wedding`, `Party & Editorial`, `Hair, Draping & Trials`) |
| `/booking` | Standalone Plan Your Look composer (`?service=...&looks=...` query support) |
| `/privacy` | Privacy Policy (local-only processing disclosure) |
| `/terms` | Terms & Booking Notice |
| `/cookies` | Cookie & Local Storage Policy (with one-click `localStorage` reset) |
| `/accessibility` | WCAG 2.2 Level AA Accessibility Statement |

---

## Repository Structure

```text
deepika-makeover/
├── .github/workflows/
│   └── deploy-pages.yml         # Automated lint, typecheck, test, build & GitHub Pages deploy
├── public/
│   ├── .htaccess                # Hostinger Apache/LiteSpeed HTTPS, SPA routing, security headers & cache
│   ├── 404.html                 # Branded HTTP 404 document
│   ├── favicon.svg              # Atelier monogram icon
│   ├── og-image.svg             # OpenGraph social preview card
│   ├── rose-branch.jpg          # Botanical rose accent artwork
│   ├── robots.txt               # Crawler directives
│   ├── sitemap.xml              # Canonical sitemap
│   └── llms.txt                 # Machine-readable atelier index
├── src/
│   ├── config/studio.ts         # Single-file studio contact, domain, and service-area settings
│   ├── data/makeupCatalog.ts    # Undertones, disciplines, finish moods, lighting & hygiene specs
│   ├── lib/                     # Pure validation, chair time math & prep planner date helpers
│   ├── components/              # Layout, sections, 2D SVG vanity, calculator, botanical accents
│   ├── pages/                   # Home, Services Directory, Look Plan, Legal & 404 pages
│   ├── styles/                  # Design tokens, typography, silk-paper texture & responsive base
│   └── test/                    # Vitest + Testing Library + axe-core integration suite
└── vite.config.ts               # Base path (`VITE_BASE_PATH` or `/`) & router chunk config
```

---

## Quick Configuration Before Launch

All owner-specific contact and domain settings are centralized in [`src/config/studio.ts`](src/config/studio.ts):

| Field | Purpose | Example |
| --- | --- | --- |
| `studioPhone` | Public phone number rendered in Hero & Footer (`tel:` link) | `'+91 98100 00000'` |
| `whatsappNumber` | Digits with country code; enables `wa.me` send button on brief confirmation | `'919810000000'` |
| `instagramHandle` | Handle or profile URL rendered in Hero & Footer | `'@deepikamakeover'` |
| `studioEmail` | Public inquiry email (`mailto:`) shown in Footer & Legal pages | `'hello@deepikamakeover.com'` |
| `siteUrl` | Canonical URL used for runtime OpenGraph tags & `<link rel="canonical">` | `'https://deepikamakeover.com'` |
| `cityArea` | Delhi NCR service coverage label | `'Delhi NCR (South Delhi, Central Delhi, Gurugram, Noida)'` |

> If launching on a custom domain other than `deepikamakeover.com`, also update the domain URL in [`index.html`](index.html), [`public/robots.txt`](public/robots.txt), [`public/sitemap.xml`](public/sitemap.xml), and [`public/llms.txt`](public/llms.txt).

---

## Tech Stack

- **UI & Routing:** React 19, TypeScript 6 (`strict`), React Router 7
- **Build & Assets:** Vite 8, self-hosted `@fontsource/cormorant-garamond` & `@fontsource/inter`
- **Quality & Testing:** ESLint 10, Vitest 5, Testing Library, `axe-core`

---

## Local Development & Scripts

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Static analysis & typechecking
npm run lint
npm run typecheck

# Run unit, DOM interaction & axe accessibility tests
npm run test

# Production build (outputs dist/ with base '/')
npm run build

# Optional build for a subpath host (e.g. GitHub Pages)
VITE_BASE_PATH=/deepika-makeover/ npm run build
```

---

## Privacy & Security

- Zero third-party analytics, ad pixels, or tracking cookies run on this site.
- Look-plan details stay client-side in the browser; only optional **Prep Planner** checklist progress uses `localStorage` (clearable anytime from `/cookies`).
- [`public/.htaccess`](public/.htaccess) blocks dotfile exposure, enforces HTTPS, routes only valid SPA paths to `index.html` while returning HTTP `404` for unknown routes, sets strict `Content-Security-Policy` and transport security headers, and configures Brotli/Gzip compression and asset caching.
