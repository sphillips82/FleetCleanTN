# Project memory

## Product intent & audience

- Fleet Clean TN — commercial fleet washing/cleaning service serving Tennessee.
- Primary customer action: request a fleet washing quote via website contact form.
- Audience: commercial fleet operators/managers seeking mobile fleet cleaning.
- SEO strategy: hub-and-spoke — 7 service pages + 1 service-areas hub + 3 city pages, all driven by data files and shared templates (13 total pages).

## Brand personality & voice

- Professional, direct, service-oriented.
- Communication emphasizes speed of quoting and fleet-specific expertise.
- Phone `(629) 209-9274` remains primary direct contact alongside email.
- No fabricated locations, customers, contracts, ratings, reviews, addresses, or hours; brand stays separate from Clean It TN.

## Visual design & UX direction

- Stack: Vite + React (JSX) + Tailwind CSS + lucide-react icons; `react-router` imports (not react-router-dom) for SSR compatibility.
- Contact form fields preserved as-is; existing visual design not to be altered.
- Desktop header + footer have "Service Areas" nav; mobile has a quick-nav row.
- All images have explicit dimensions (CLS prevention); no stock/artificial photos added.
- Every page offers three conversion paths: call, email, quote form.
- FAQ content targets AI/voice search: off-hours scheduling, quote readiness, verified service cities (Nashville, Murfreesboro, Clarksville) with crawlable link to service areas.

## Decisions, constraints & rationale

- **Contact email**: `sales@getfleetcleantn.com` replaces all customer-facing instances of `quote@fleetcleantn.com`.
- **Form backend**: Supabase Edge Function (`contact-form`) via Resend; `RESEND_API_KEY` as Supabase secret; sender = reply-to = sales@ address. Frontend needs `Authorization: Bearer <anon key>` header; env vars `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` required.
- **GA4**: `generate_lead` fires only after confirmed Resend delivery; useRef dedupe guard; only `currency`/`value` sent, no PII. Measurement ID `G-ZWYVYT4261` in `index.html`.
- **Pre-rendering**: build-time SSR via `ssrLoadModule` (`prerender.mjs`, `entry-server.tsx`, hydrateRoot in `main.tsx`); zero extra deps. Router in entry points, not `App.tsx`. Nested output `dist/<slug>/index.html` for all pages including `/go`.
- **ServicePage**: receives `service` as prop from `App.tsx` (static routes, no `useParams`/`Navigate`) — avoids the empty-SSR bug pattern.
- **SEO**: LocalBusiness/WebSite/FAQPage JSON-LD in homepage `@graph`; per-page Service + BreadcrumbList on service pages; per-page title/desc/canonical/OG/Twitter at pre-render. Sitemap: exactly 12 canonical URLs; `/go` excluded and noindexed. No hash-anchor URLs.
- **/go**: protected outreach page, pre-rendered, functional URL params, excluded from sitemap/indexing.
- **404**: unknown URLs serve SPA shell via `_redirects` — known hosting limitation, deferred.
- **Phase 6 status**: ✅ COMPLETE (final report delivered). Verified saved prior work, ran production build (13 pages, no warnings), full regression validation passed (12 indexable pages: unique H1/titles/descriptions/canonicals, valid JSON-LD, working CTAs; sitemap = 12 URLs). Nothing published.
- **Phase 6 recommendations (reported, not implemented)**: additional GA4 events for phone-call clicks, email clicks, form-scroll engagement — awaiting user discussion.
- **Do not** modify unrelated functionality, form, or visual design. Publish only with explicit approval.

## Open questions & assumptions

- Confirm Resend sender domain verification for `sales@getfleetcleantn.com`.
- Confirm production env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) are set in deployed frontend.
- Post-deploy verification needed: browser hydration, real-device nav, GA4 DebugView for `generate_lead`, direct-nav/refresh behavior.
- True HTTP 404 for unknown URLs — hosting-level, deferred to Phase 7.
- **Phase 7 scope (deferred)**: hosting 404 fix, post-deploy browser/device testing, integration of new photos from user's Drive classification project.
- Decision pending with user: whether to add GA4 click/scroll conversion events.
- Phase 7 not started.

## Phase 7: Final QA + closeout — COMPLETE (Dec 4)

- **Hydration fix (release blocker)**: main.tsx now hydrates when root has pre-rendered children, uses createRoot when empty (dev). Fixed the reported "error while hydrating" on empty dev root. Router imports standardized to react-router. HashScroller added: /#contact etc. scroll to the target section after client-side nav.
- **Quote CTAs fixed (release blocker)**: All 21 quote buttons on 7 service + 3 city pages + hub now Link to /#contact (previously scrolled to a non-existent section). Verified in dist output.
- **404 fix**: _redirects catch-all replaced with "/* /404.html 404"; dist/404.html pre-rendered (unique title, no canonical). Known routes resolve as static files first. WWW 301 already present. NOT VERIFIED live: Bolt preview cannot exercise host redirect status codes — needs Netlify preview/deploy check.
- **Footer placeholders**: Privacy/Terms links removed (pending approved URLs) — noted as deferred.
- **Nashville H1 duplicate fixed**: homepage vs /nashville/ shared identical H1; location page now "Fleet Washing Services in Nashville, TN" (12/12 distinct).
- **Unused code removed**: 7 pre-existing TS6133 imports (Footer/Hero/Services) + unused locations/otherLocations in LocationPageTemplate. typecheck now exits 0.
- **Command results (clean npm ci)**: npm ci 0; typecheck 0 errors; lint 0 errors 1 warning (react-refresh/only-export-components in main.tsx — HashScroller helper, cosmetic, no impact); build 0 (14 outputs: 13 routes + 404.html); validate.mjs all PASS.
- **Release candidate counts**: 13 pre-rendered routes + 404.html; 12 indexable; sitemap exactly 12 canonical URLs; robots.txt references sitemap, does not block /go (its noindex is honored via meta); /go single noindex,follow; titles/descs/canonicals 12/12 distinct, og:url matches routes; JSON-LD parses, no fabricated claims; /go outreach links intact (no documented param-forwarding requirement — destination links unchanged, reported behavior).
- **Quote form path verified in code**: form posts to Supabase contact-form; edge function returns success only after Resend acceptance (delivery id present); generate_lead fires client-side only after that success, deduped via useRef, currency/value only. Resend acceptance vs inbox delivery + GA4 DebugView count remain PENDING real-request verification (no real quote submitted per instruction).
- **Production verification status**: GSC sitemap submitted, 12 pages discovered, 11 new pages inspected + indexing requested (owner-completed, not repeated). Remaining manual: desktop/mobile browser pass, hydration/console check, direct-nav + refresh, GA4 DebugView event, live form delivery test.
- **Deferred**: new photos (Drive classification), redesign, tel/email click tracking (recommended events: tel_click on tel: CTAs, email_click on mailto: CTAs — reported, awaiting approval), Privacy/Terms URLs, host-level 404 live verification.
- **Sync**: NOT synced — no git remote/repo in this environment; user must commit/push the tested revision. Do not publish without explicit owner approval.

