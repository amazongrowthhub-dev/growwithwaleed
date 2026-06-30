# Build status — 3D Portfolio

Tracks progress against the master spec (`CLAUDE.md` in the parent folder, §13 build phases).

## Stack as built
- **Next.js 16.2.9** (App Router) — note: spec said 15; scaffold pulled 16.
  The real constraint is **React 19** (for R3F 9), which is satisfied (19.2.4).
  Next 16 has breaking changes — read `node_modules/next/dist/docs/` before
  writing framework code. `params`/`searchParams` are **Promises** (await them).
  `ssr:false` dynamic imports must live inside a **Client Component**.
- TypeScript strict, Tailwind 4 (CSS-variable tokens in `app/globals.css`), Zod content.
- Node installed via Homebrew (`/opt/homebrew/bin/node`, v26).

## Phase status
- [x] **Phase 1 — Foundation.** Complete, fast, convertible 2D site.
  - Design tokens (dark cinematic + warm gold accent), Inter/Sora fonts.
  - Typed content (`/content`, Zod-validated): 17 services in 4 phases, stats,
    process, testimonials, FAQ, nav.
  - All DOM sections (`/components/sections`): Hero, Trust, Problem, Services,
    Process, Proof, About, FAQ, Contact, Footer.
  - Routes: `/`, `/services/[slug]` (17 SSG pages), `/about`, `/contact`,
    `/privacy`, `/terms`, `sitemap.xml`, `robots.txt`.
  - Lead form + `/api/lead` route (Zod validation, honeypot, rate limit).
    Delivery (email/CRM) is stubbed — see Phase 6.
  - SEO: server-rendered copy, per-route metadata, JSON-LD
    (ProfessionalService/Person/FAQPage/Service), OG tags.
  - A11y: skip link, landmarks, focus rings, native `<details>` FAQ,
    reduced-motion CSS.
  - ✓ `npm run build`, `tsc --noEmit`, `eslint` all clean.
- [x] **Phase 2 — Scroll & motion (DOM).** Complete.
  - Lenis smooth scroll wired to GSAP ScrollTrigger via `gsap.ticker`
    (`components/providers/SmoothScroll.tsx`), disabled under reduced-motion.
  - Zustand store (`lib/store.ts`): `activeSection`, `qualityTier`,
    `reduceEffects` — shared state for the DOM now and the 3D scene (Phase 3).
  - Framer Motion reveals (`components/ui/Reveal.tsx`: Reveal/RevealGroup/
    RevealItem) applied to Problem, Services, Process, Proof. Reduced-motion aware.
  - Animated count-up trust bar (`components/ui/Counter.tsx`) — SSR shows the
    real number (no-JS safe), client animates from 0 on scroll-in.
  - Active-section nav highlight via IntersectionObserver → store (`Nav.tsx`).
  - ✓ build / tsc / eslint clean; verified at runtime (cards opacity 1,
    counters reached targets, Lenis active).
  - Note: the Claude preview screenshot tool renders black at non-zero scroll
    on this page (fixed-gradient backdrop + headless compositor). Not a bug —
    DOM verified via eval. Hero (scroll 0) screenshots fine.
- [x] **Phase 3 — 3D core.** Complete & verified rendering at high tier.
  - `components/three/`: `HeroCanvas` (capability detect + `ssr:false` dynamic
    import + 2D fallback + offscreen/tab pause), `WarehouseScene` (Canvas root,
    ACESFilmic, AdaptiveDpr, PerformanceMonitor stepping tier *down*),
    `SceneContent` (instanced cartons, steel racking, running conveyor,
    forklift(s) on baked path, dust particles, warm key + cool fill + spot +
    drei `<Environment>` reflections, fog), `CameraRig` (intro fly-in on load +
    window-tracked mouse parallax + idle dolly), `Effects` (tier-gated
    bloom + vignette).
  - `lib/capability.ts`: WebGL2 / deviceMemory / cores / connection /
    reduced-motion detection → render3D decision + start tier; `tierConfig`
    per spec §7 table.
  - Three.js is code-split (loaded after first paint, never blocks LCP).
    `transpilePackages:['three']` set in `next.config.ts`.
  - Verified: canvas 2560×1640 @ DPR2, scene renders, camera animates between
    frames. Mount lives in `Hero.tsx` behind the readability scrims.
  - `components/three/BrandedBox.tsx`: runtime-drawn canvas texture
    ("amazon" wordmark + smile-arrow + barcode, no external image) applied
    to foreground hero cartons (`LabeledBox`, 4 fixed spots) and a cursor-
    follow box (`MouseFollowBox`) that maps screen position directly to a
    world position (NOT via camera raycast — the camera also parallaxes
    toward the cursor via CameraRig, and raycasting through a moving camera
    partly cancels the box's apparent motion; direct NDC→world mapping
    avoids that). Both skip rendering at the `low` tier to protect weak
    devices. ⚠️ Legal note below.
  - Contact email is `amazongrowthhub@gmail.com`, single source in
    `content/site.ts` (`site.email`), used everywhere (footer, contact,
    SEO/JSON-LD).
- [ ] **Phase 4–7.** Cinematics, tier-gated post-FX, conversion integrations,
  hardening (perf budget, a11y audit, Lighthouse, visual regression).

## ⚠️ Legal note — Amazon trademark on boxes
At Waleed's explicit request, the foreground cartons and the cursor-follow
box display a hand-drawn "amazon" wordmark + smile-arrow (not Amazon's
actual logo asset, but a close visual reference to it). This site has no
affiliation with Amazon. Using their trademark on a commercial site that
sells unaffiliated consulting services carries real trademark-infringement
/ false-endorsement risk. The original spec explicitly recommended against
any real brand marks for this reason. If this becomes a problem, swap
`createLabelTexture()` in `components/three/BrandedBox.tsx` for a generic
"FBA SHIPMENT" label — the function is isolated and one self-contained
edit away from removing the references.

## Open questions blocking later phases (spec §14) — need Waleed's input
Placeholders are flagged in code (`placeholder: true`, `TODO(waleed)`):
- **Real trust-bar stats** — years, sellers, units, marketplaces (`content/site.ts`).
- **Permissioned testimonials / case studies** — currently sample, `placeholder:true`.
- **Primary CTA wording + the offer** behind "Book a Free Wholesale Audit".
- **Booking tool** (Calendly/Cal.com/form) and **where leads land** (email/CRM/sheet).
- **Brand assets** — logo, palette, headshot, fonts (current = dark + gold default).
- **Domain** (set `SITE_URL` in `lib/seo.ts`), hosting, analytics choice.
- **Flagship vs. supporting services** — current flagship picks are a guess
  (`flagship:true` in `content/services.ts`).

## Run it
```
cd portfolio
npm run dev      # http://localhost:3000
npm run build    # production build
```
