# Project memory

## Product intent & audience

- Fleet Clean TN — commercial fleet washing/cleaning service serving Tennessee.
- Primary customer action: request a fleet washing quote via website contact form.
- Audience: commercial fleet operators/managers seeking mobile fleet cleaning.

## Brand personality & voice

- Professional, direct, service-oriented.
- Customer-facing communication emphasizes speed of quoting and fleet-specific expertise.
- Phone remains primary direct contact channel alongside email.

## Visual design & UX direction

- Stack: Vite + React (JSX) + Tailwind CSS + lucide-react icons.
- Contact form fields preserved as-is; design is established and should not be altered.
- Existing site sections include at minimum: Hero, Contact (with "Email Us" link + quote form), Footer (with contact info).
- GA4 tag (`gtag`) installed in `index.html` (standard script-based setup); Enhanced Measurement enabled.

## Decisions, constraints & rationale

- **Contact email**: `sales@getfleetcleantn.com` replaces all customer-facing instances of `quote@fleetcleantn.com` (links, form delivery target, error fallback messages, reply-to).
- **Form submission backend**: Supabase Edge Function (`contact-form`) using Resend API; `RESEND_API_KEY` configured as Supabase secret.
- **"Failed to fetch" root cause**: Frontend fetch to edge function was missing `Authorization: Bearer <anon key>` header. Fixed by adding the header.
- **Delivery confirmation**: Edge function verifies Resend returns a real delivery id before reporting success; failure shows a clear error message instead of false success.
- **Edge function config**: `supabase/config.toml` created (was missing) to enable proper deployment.
- **Form email setup**: `sales@getfleetcleantn.com` set as both sender (from) and reply-to so the business can reply directly to the customer.
- **Phone number**: `(629) 209-9274` — unchanged, must be preserved.
- **Environment variables**: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` required in frontend env for form to function; if missing, fetch URL resolves to `undefined/...` causing "Failed to fetch."
- **GA4 lead conversion tracking**: `generate_lead` event fires only after backend confirms successful Resend delivery — never on button click alone or on failed delivery.
  - Uses existing GA4 tag only (Measurement ID `G-ZWYVYT4261`); no new tag or duplicate installation.
  - `useRef` guard prevents duplicate events from repeated success callbacks (once per page session).
  - Only `currency` and `value` sent; no PII (names, phone, email, message content) sent to GA4.
  - TypeScript: `gtag` declared on `window` object for type safety.
- **Do not** modify unrelated site functionality or visual design.

## Open questions & assumptions

- **Resend sender domain verification**: `sales@getfleetcleantn.com` must be verified as a sender domain in the Resend dashboard; if not verified, Resend rejects outbound emails before delivery. Cannot verify from code — user must confirm in Resend account.
- Assumption: `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are set in the deployed frontend environment (local `.env` exists, but production env vars need confirmation).
- Assumption: User will verify `generate_lead` appears in GA4 DebugView or Realtime after a successful live test submission.
## SEO implementation (Dec 2026)

- **index.html**: Title/meta description updated to "Mobile Fleet Washing Nashville TN | Fleet Clean TN" (per user-supplied copy); OG/Twitter tags matched. LocalBusiness JSON-LD moved into `@graph` array with WebSite and FAQPage (mirrors visible FAQ content); fabricated address/geo/openingHours removed from schema; email corrected to sales@getfleetcleantn.com. GA4 tag, canonical, geo tags, GSC verification all preserved.
- **sitemap.xml**: Removed invalid hash-anchor URLs (#services/#about/#contact); single canonical homepage URL remains.
- **robots.txt**: Already correct — untouched.
- **Gallery.tsx / About.tsx**: Added loading="lazy" + width/height to below-fold images to reduce layout shift; alt text made more descriptive.
- **Protected, unchanged**: contact form + edge function, Resend delivery, generate_lead GA4 event, phone (629) 209-9274, sales@getfleetcleantn.com links, design/layout.
- **Known limitation (reported, not fixed)**: Site is a client-side rendered SPA — meaningful content is not in the initial HTML response. Lowest-risk future fix would be pre-rendering or SSG, but that requires a framework change explicitly out of scope this phase.
- **Future phase candidates**: dedicated service/location pages (would then need sitemap + BreadcrumbList entries), Google Business Profile, customer review acquisition.

## Phase 3: Static pre-rendering (Dec 2026)

- **Approach**: Build-time pre-rendering using Vite's built-in `ssrLoadModule` — zero new dependencies, no framework migration. `prerender.mjs` renders routes to static HTML injected into dist/index.html after `vite build`.
- **Files**: `prerender.mjs` (new), `src/entry-server.tsx` (new, uses StaticRouter from `react-router` — not `/react-router-dom/server`, which v7 doesn't export), `src/main.tsx` (createRoot → hydrateRoot + BrowserRouter), `src/App.tsx` (Router moved out of App to entry points; `react-router-dom` → `react-router` imports for SSR compat), `package.json` (build script now `vite build && node prerender.mjs`).
- **Result**: dist/index.html now contains ~38KB of real crawlable content (H1, services, service areas, FAQ Q&A, contact links, JSON-LD, GA4 tag) without JS execution. React hydrates client-side; interactivity preserved.
- **Phase 4 ready**: Add future service page routes to the `routes` array in `prerender.mjs` to pre-render them — each gets its own static HTML file for independent indexing.
- **Note**: `npm run typecheck` reports pre-existing unused-import errors in Footer/Hero/Services (unrelated, existed before this phase).

## Phase 4: Service pages — IN PROGRESS (Dec 1, paused mid-implementation)

### Completed and verified
- `src/data/services.ts` (new): content for all 6 services (slug, title, metaDescription, h1, overview, vehicleTypes, benefits, process, faqs, schemaDescription). Unique B2B copy per service; no fabricated claims, no pricing, no school-district implications, no interior-trailer-washout claims.
- `src/components/ServicePageTemplate.tsx` (new): reusable template — breadcrumb, H1, overview, vehicles/benefits, 4-step process, FAQs, related-service links, CTA band with phone/email, footer. Imports `Link` from `react-router` (NOT react-router-dom — CJS/SSR issue).
- `src/components/ServicePage.tsx` (new): slug lookup wrapper. **Contains the unresolved bug — see below.**
- `src/App.tsx`: routes added for all 6 services + `*` → Home. Routes are STATIC paths (`/${s.slug}`), no `:slug` param.
- `prerender.mjs`: 7 routes; injects per-page title/description/canonical/OG/Twitter into dist HTML; injects Service + BreadcrumbList JSON-LD (separate graph script) referencing existing `#business` entity; writes nested `dist/<slug>/index.html`. Verified all 7 files were written.
- `Services.tsx`: local array renamed `services` → `serviceCards` (shadowed the data import and crashed SSR — fixed); added "Explore Our Fleet Washing Services" crawlable link block.
- `Footer.tsx`: Services column now links to the 6 new pages via real hrefs.
- `public/sitemap.xml`: all 6 new canonical URLs added; `/go` excluded as required.
- Build passes (`npm run build`), all 7 pages pre-render without runtime crash.

### UNRESOLVED BUG (fix first tomorrow)
Service pages pre-render with an EMPTY root div (~24 chars) instead of content. Symptom: `<Navigate> must not be used on the initial render in a <StaticRouter>` warning on every service route, and `dist/mobile-fleet-washing/index.html` root is empty.
Root cause identified: `App.tsx` defines static routes (`path="/mobile-fleet-washing"`) but `ServicePage.tsx` reads the slug via `useParams()` — there is no `:slug` dynamic segment, so `slug` is `undefined`, `getService()` returns `undefined`, and `<Navigate to="/">` renders during SSR, producing empty HTML.
Planned fix (do NOT re-architect): pass the service as a prop instead of params — in `App.tsx`: `element={<ServicePage service={s} />}` (import `services` there); change `ServicePage.tsx` props to `{ service: ServiceData }` and render `<ServicePageTemplate service={service} />` directly, removing `useParams`/`Navigate`. Then rebuild and re-verify.
Homepage (`/`) pre-renders correctly (~38KB content) — Phase 3 work is intact; do not touch it.

### Remaining acceptance criteria
1. Apply fix above; confirm each `dist/<slug>/index.html` root contains unique H1 + content.
2. Verify per-page metadata (title/canonical/OG) actually landed in each file (injection code exists but was not yet verified after fix).
3. Validate the injected Service/BreadcrumbList JSON-LD parses per page.
4. `npm run typecheck` (pre-existing unused-import warnings in Footer/Hero/Services are NOT new — ignore).
5. Browser hydration check not possible in this environment — flag for manual verification after deploy.
6. Direct-nav/refresh: trailing-slash static dirs match `_redirects` SPA fallback; confirm on host.
7. Write Phase 4 completion report per spec.

## Phase 4: Service pages — COMPLETE (Dec 2)

- **Routing defect fixed**: `ServicePage.tsx` now receives `service` as a prop from `App.tsx` (static routes, no `useParams`/`Navigate`). Empty-body bug resolved; zero Navigate warnings during pre-render.
- **Validation (validate.mjs, kept in repo)**: All 7 pages PASS — nonempty root (16.7–40.4 KB), unique H1, FAQs, unique title/meta desc, self-canonical, Service + BreadcrumbList JSON-LD (both blocks parse), phone/email CTAs, related links; homepage links to all 6 services.
- **TypeScript**: No new errors. Six pre-existing TS6133 unused-import warnings (Footer, Hero, Services) — present before Phase 4, left untouched.
- **Sitemap**: 7 canonical URLs; `/go` excluded. Direct-nav/refresh work via static dirs + `_redirects` SPA fallback.
- **/go**: Now pre-rendered to `dist/go/index.html` with single `<meta name="robots" content="noindex, follow" />` (base index,follow tag stripped during that build to avoid duplicates). Removed from search indexing, still functional, still excluded from sitemap.
- **404 behavior**: Unknown URLs fall back to SPA shell (homepage content) via `_redirects` `/* /index.html 200`. Not a true 404 — acceptable SPA convention; true 404s would require host-level config (flag for future if needed).
- **Final build**: `npm run build` passes; all 8 pages pre-render; validate.mjs exits 0.
- **Outstanding/limitations**: (1) Browser hydration + real-device testing not possible in this environment — verify after deploy. (2) Unknown URLs serve homepage HTML with 200 rather than HTTP 404. (3) Pre-existing unused-import warnings remain.
- **NOT done (future phases)**: Do NOT publish from this session. Phase 5 city pages not started.
