# YojanaSaathi Frontend Redesign Plan (`REDESIGN_PLAN.md`)

## Asset Inventory & Usage Plan
Found in `Frontend/public/` and `Frontend/public/assets/`:
- **Keep & Use**:
  - `logo-bg.png` / `logo.png` — Brand mark in Navbar, Auth, and Footer.
  - `agent-pipeline.svg` (18 KB) — Used on About page ("How the deterministic + AI pipeline works").
  - `system-architecture.svg` (22 KB) — Used on About page ("Open-source architecture").
  - `bottom-waves.svg` (98 KB) — Used subtly with CSS mask/opacity behind the Home Trust/Transparency band.
  - `divider.svg`, `header-banner.svg`, `footer-banner.svg` — Available as subtle structural accents where appropriate.
- **Retire / Remove**:
  - `loader.mp4`, `loader-ring.mp4`, `loop.mp4` — **Delete** these 3 video files (~6.8 MB) and remove all `<video>` loader usage from `app/(public)/page.tsx`, `components/landing/hero.tsx`, and `components/ui/splash-screen.tsx`.
  - `woman.png`, `labour.png`, `labour2.png`, `kids.png` (1.8–2.8 MB each) — Replace heavy multi-MB raster silhouettes in FAQ with lightweight inline SVG civic line-art so mobile Lighthouse performance stays high.
  - `Center-Ai-Code.svg` (1.18 MB) / `.png` (1.41 MB) — Too heavy for mobile; replaced by bespoke lightweight composed Hero SVG scene.

## Consistency & Data Fixes
- Create `Frontend/lib/site-stats.ts` as single source of truth:
  - `4,700+` schemes mapped (4,702 in `schemes.json`)
  - `28+` States & UTs covered
  - `100%` Deterministic scoring
  - `₹2,83,000 Cr+` Unclaimed benefits
- Add `cleanSchemeTitle(raw: string)` in `Frontend/lib/utils.ts` to strip stray literal quotes (`"`, `'`, `“`, `”`) and normalize spacing without modifying `schemes.json` or the backend.

## Execution Phases

### Phase 1: Design System & Global Shell
- Update `Frontend/app/globals.css` with Indian tricolor palette tokens, WCAG AA contrast, focus-visible rings, and reduced-motion rules.
- Add `LenisProvider` (`Frontend/components/ui/lenis-provider.tsx`) integrated with GSAP `ScrollTrigger`.
- Update `Frontend/components/ui/navbar.tsx` with:
  - 3px tricolor top strip
  - Slim civic utility bar: Skip-to-content link, Text Size toggle (`A-` / `A` / `A+`), and `EN / हिन्दी` UI toggle (persisted in context/localStorage for key shell & hero labels)
  - Clean responsive navigation
- Update `Frontend/components/ui/footer.tsx` with structured civic columns, tricolor strip, and clear **"Independent open-source platform — not affiliated with the Government of India"** notice.
- Refine `Frontend/components/ui/chat-floating-button.tsx` ("Ask AI Saathi") with saffron-fill/navy-ink button, `motion` expand/collapse, and accessible keyboard/focus handling.
- Delete `loader.mp4`, `loader-ring.mp4`, `loop.mp4` and remove video loader from `app/(public)/page.tsx` and `splash-screen.tsx`.

### Phase 2: Home Page Redesign (`app/(public)/page.tsx` & `components/landing/`)
- **Composed Animated Hero (`hero.tsx` + `hero-scene.tsx`)**: Editorial split layout on warm paper. Left: headline, single-source-of-truth copy, saffron primary CTA (`bg-saffron text-ink-navy`), chakra-blue secondary CTA, India-green trust pills. Right: composed multi-layer SVG civic discovery scene (Ashoka-inspired geometric wheel, citizen profile node, animated flow paths, live-styled scheme match cards with India-green/amber confidence rings) animated with GSAP `useGSAP`.
- **Count-up Stats Band (`stats-bar.tsx`)**: Tabular-nums GSAP ScrollTrigger count-up using `site-stats.ts`.
- **Pinned Scroll-Driven "How It Works" Story (`how-it-works.tsx`)**: 3-step editorial walkthrough (1. Share Profile Once, 2. Deterministic Rule Matching, 3. Document Checklist & Application Draft) with ScrollTrigger pin on desktop (`>= 768px`) and clean stacked cards on mobile.
- **Bento Category Showcase (`category-bento.tsx`)**: Interactive bento grid of top welfare categories (Agriculture, Health, Education, Housing, Women & Child, Pension, Livelihood, Finance) with hover expansion and direct links to `/schemes?category=...`.
- **Trust & Transparency Section (`features.tsx`)**: Asymmetric editorial layout highlighting deterministic auditability, privacy, and open-source code, backed subtly by `bottom-waves.svg`.
- **Refined FAQ Accordion (`faq.tsx`)**: Accessible accordion with smooth `motion` height/opacity transitions and lightweight inline SVG civic accent.

### Phase 3: Browse Schemes & Scheme Detail (`app/(public)/schemes/`)
- Replace dark hero with a refined light/navy-accented civic header matching the cream canvas.
- Clean scheme titles with `cleanSchemeTitle()`, fix awkward truncation, and replace emoji category icons with crisp inline SVGs.
- Sync search & category filters with URL query params (`?q=...&category=...`).
- Redesign `/schemes/[id]` detail page with clear eligibility rules breakdown, required documents checklist, benefit summary, and prominent "Check my eligibility" / "Draft application" CTAs.

### Phase 4: About Page (`app/(public)/about/page.tsx`)
- Replace dark grid hero with cohesive warm-paper + navy-ink editorial hero, consistent `28+ States & UTs` and `4,700+ Schemes` stats, interactive architecture showcase using `agent-pipeline.svg` and `system-architecture.svg`, and clear open-source / non-government disclaimer.

### Phase 5: App & Auth Pages (`chat`, `dashboard`, `documents`, `login`, `register`)
- Align `dashboard`, `documents`, `chat`, `login`, and `register` with the new design tokens, WCAG AA contrast, accessible form labels, and `motion` micro-interactions while preserving all existing auth, Supabase, and API behavior.

### Final QA
- Playwright screenshots at `390px` and `1440px` after each phase.
- Final Lighthouse mobile pass, contrast & keyboard-focus audit, and `prefers-reduced-motion` verification.
