# YojanaSaathi Design System (`DESIGN.md`)

## 1. Visual Identity & Point of View
YojanaSaathi is an independent, open-source civic welfare discovery platform for India. Its visual language bridges **editorial civic clarity** (warm paper, crisp navy ink, authoritative Fraunces serif display headlines) with **modern Indian tricolor restraint** (saffron for primary civic actions, India green for verified/eligible states, Ashoka chakra blue for trust, links, and institutional structure).

We deliberately avoid:
- Generic dark SaaS gradients or glowing neon cards
- Cliché all-caps tracked-out eyebrow labels above every heading
- Identical rounded-card grids with uniform shadows
- Official government emblems (e.g., State Emblem of India) — YojanaSaathi is clearly marked as an independent open-source platform.

---

## 2. Color Tokens (Indian Flag Palette + Warm Paper)

| Token | Hex | Role & WCAG AA Rules |
|---|---|---|
| `--color-warm-paper` | `#FBF7F1` | Primary page canvas (warm off-white) |
| `--color-surface-elevated` | `#FFFFFF` | Cards, panels, modals, utility bar |
| `--color-surface-muted` | `#F3EDE2` | Subtle secondary surface, table headers, input backgrounds |
| `--color-ink-navy` | `#0B1E3D` | Primary text, headings, dark footer, primary borders (`15.2:1` on warm paper) |
| `--color-chakra-blue` | `#1D4ED8` / `#000080` (`#163A70` primary link) | Trust accents, links, active nav indicators, focus rings (`8.9:1` on warm paper) |
| `--color-saffron` | `#FF9933` (fill) / `#D96B08` (hover fill) | **Primary action fills ONLY** with `--color-ink-navy` text (`7.4:1` contrast). Never use small saffron text on white/cream. |
| `--color-india-green` | `#138808` (accent) / `#0F6E06` (text) | Eligible, verified, success states, deterministic engine badges (`6.4:1` on white) |
| `--color-amber-caution` | `#9A5B00` | Boundary / verify-with-authority states (`5.3:1` on white) |

### Tricolor Hairline Rule
A 3px top accent strip (`#FF9933` 33.3%, `#FFFFFF` 33.3%, `#138808` 33.3%) anchors the utility bar and footer without overwhelming the page.

---

## 3. Typography & Type Scale

- **Display**: `Fraunces` (`--font-display`, optical size, `SOFT`, `WONK`) — used for `h1`–`h3` and hero statements. `text-wrap: balance`.
- **Body / UI**: `Inter` (`--font-body`) — crisp legibility for dense scheme metadata, forms, and long-form eligibility criteria.
- **Numeric / Codes**: `JetBrains Mono` (`--font-mono`, `font-variant-numeric: tabular-nums`) — confidence percentages, scheme counts, monetary benefits (`₹6,000/yr`).

| Role | Size (Mobile → Desktop) | Line Height | Weight |
|---|---|---|---|
| Hero Display (`h1`) | `2.25rem` → `3.75rem` | `1.10` | `600` |
| Section Display (`h2`) | `1.75rem` → `2.5rem` | `1.18` | `600` |
| Card / Subheading (`h3`) | `1.125rem` → `1.375rem` | `1.3` | `600` |
| Body | `1rem` | `1.6` | `400` |
| UI / Meta | `0.875rem` / `0.75rem` | `1.4` | `500` |

Line length capped at `65ch`–`75ch` for prose.

---

## 4. Spacing, Radii & Elevation
- **Container**: `max-w-7xl` (`1280px`) with `px-4 sm:px-6 lg:px-8`.
- **Border Radius**: Intentional hierarchy — `rounded-2xl` (`16px`) for hero/feature panels, `rounded-xl` (`12px`) for cards, `rounded-lg` (`8px`) for buttons/inputs, `rounded-full` for pills/avatars.
- **Borders over Shadows**: Prefer crisp `1px` borders (`border-ink-navy/10`) with subtle hover elevation rather than heavy drop shadows.

---

## 5. Motion & Performance Rules
1. **Compositor-only**: Animate ONLY `transform` (`x`, `y`, `scale`, `rotation`) and `opacity` / `autoAlpha`. Never animate `width`, `height`, `top`, `left`, or `margin`.
2. **Reduced Motion**: Wrap all GSAP/ScrollTrigger setups in `gsap.matchMedia()` checking `(prefers-reduced-motion: reduce)`. Under reduced motion, skip non-essential motion and render final states immediately.
3. **Mobile Restraint**: Disable heavy pinning (`pin: true`) and parallax on `< 768px` (`isMobile`) to protect low-end Android devices and Lighthouse mobile performance.
4. **Smooth Scroll**: `Lenis` synced with `gsap.ticker` and `ScrollTrigger.update`, automatically disabled when `prefers-reduced-motion: reduce` is active.
5. **Cleanup**: Always use `useGSAP({ scope })` or `ctx.revert()` on unmount.
6. **Zero Video Loaders**: No `.mp4` splash screens or hero videos. Instant first paint.
