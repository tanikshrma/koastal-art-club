# Koastal Art Club

Frontend-only Next.js (App Router) website for **Koastal Art Club**, an art and craft workshop studio in North Goa, India.

## Technology Stack

- **Framework:** Next.js 15.4 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript 5.9 (strict mode)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Typography:** Cormorant Garamond & Outfit via `next/font/google`
- **Motion & Smooth Scrolling:** Lenis, GSAP + ScrollTrigger, and `motion/react` (with `prefers-reduced-motion` support)
- **Icons:** Lucide React + custom coastal outline SVG accents

## Project Structure

```text
app/
  apple-icon.png          # 180x180 Apple touch icon
  globals.css             # Theme tokens, paper-grain canvas, Polaroid & stamp card styles
  icon.png                # 192x192 brand favicon
  layout.tsx              # Fonts, canonical metadata, Open Graph, Twitter Card & LocalBusiness JSON-LD
  not-found.tsx           # Branded custom 404 page
  page.tsx                # Home page entry
  robots.ts               # Dynamic /robots.txt
  sitemap.ts              # Dynamic /sitemap.xml
components/
  AboutSection.tsx        # Editorial brand story with rotated Polaroid & coastal beach hut
  CoastalIcons.tsx        # Coastal outline icons & hand-painted mustard underline
  CommunitySection.tsx    # Community invitation & seashell artwork
  EnquiryModal.tsx        # Client-side validated workshop enquiry composer (no fake submission)
  FinalCTA.tsx            # Teal ocean wave & sandy shoreline call-to-action
  Footer.tsx              # Responsive footer with beach hut sketch, Explore & Let's Connect
  GalleryLightbox.tsx     # Keyboard-accessible full-screen Polaroid lightbox
  GallerySection.tsx      # Five-Polaroid coastal gallery spread
  Header.tsx              # Sticky header with active section tracking & mobile hamburger toggle
  Hero.tsx                # 100svh/100vh editorial hero with feathered seashell photography
  InstagramSection.tsx    # Instagram feed invite (@koastal_art_club)
  KoastalLandingPage.tsx  # Main landing page composition, Lenis + GSAP orchestration & floating controls
  MobileMenu.tsx          # Animated slide-over mobile navigation drawer
  PrivateExperiences.tsx  # Private events occasions list & decorated Polaroid
  UpcomingExperiences.tsx # Deep teal brushstroke banner over Goa coastline panorama
  WhyKoastal.tsx          # Four key studio benefits
  WorkshopCard.tsx        # Scalloped postage-stamp workshop card
  WorkshopModal.tsx       # Workshop details dialog with category switcher
  WorkshopSection.tsx     # Desktop infinite marquee & mobile 2-column workshop grid
data/
  koastal.ts              # Centralized brand copy, workshops, occasions, navigation & gallery data
lib/
  site.ts                 # Canonical production site URL & safe external URL validation helpers
public/
  images/                 # Optimized WebP photography, compressed transparent PNG artwork & SVGs
```

## Getting Started

### Prerequisites

- **Node.js:** `>= 20.9.0` (Node 20 LTS or Node 22 LTS recommended)
- **Package Manager:** `npm` (lockfile: `package-lock.json`)

### Installation

```bash
npm ci
```

### Local Development

```bash
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality & Production Build Commands

```bash
npm run lint        # Run ESLint (flat config)
npm run typecheck   # Run TypeScript compiler check (tsc --noEmit)
npm run build       # Build production bundle
npm run start       # Start production server locally
```

## Vercel Deployment

1. Push the repository to GitHub (ensure `package-lock.json`, `data/`, and `public/` are committed).
2. Import the repository in the Vercel dashboard.
3. Use the following project settings:
   - **Framework Preset:** `Next.js`
   - **Root Directory:** `./`
   - **Install Command:** `npm ci`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next` (default — leave blank / auto-detected by Vercel)
   - **Node.js Version:** `20.x` or `22.x`
4. Configure Environment Variables in **Project Settings → Environment Variables**:

| Variable | Scope | Required | Example | Purpose |
| --- | --- | --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Production | Recommended | `https://koastalartclub.com` | Sets canonical URLs, Open Graph URLs, `robots.txt`, and `sitemap.xml` so preview URLs are never indexed as canonical. |
| `NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL` | Production & Preview | Optional | `https://chat.whatsapp.com/...` | Enables direct external WhatsApp Community links on Community & Footer CTAs. |

No private API keys or backend secrets are required.

### Domain Configuration

Once your custom domain is attached in Vercel (**Project Settings → Domains**), set `NEXT_PUBLIC_SITE_URL` to the exact canonical HTTPS origin (e.g. `https://koastalartclub.com`) and redeploy so `sitemap.xml`, `robots.txt`, canonical tags, and structured data reflect the production domain.

## Known Limitations & Pending Client Information

- **Frontend-only enquiry flow:** The **Workshop Enquiry** modal validates fields client-side and formats a copyable message for Instagram DM rather than submitting to a backend database or email service.
- **WhatsApp Community invite URL:** Pending final invite link from the client (`NEXT_PUBLIC_WHATSAPP_COMMUNITY_URL`). Until configured, clicking WhatsApp/Community buttons opens the Workshop Enquiry modal.
- **Exact street address / contact phone / live schedule dates:** Not published in the current copy and intentionally omitted rather than fabricated.
