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