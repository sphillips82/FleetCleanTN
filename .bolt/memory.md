# Project memory

## Product intent & audience

- Fleet Clean TN — commercial fleet washing/cleaning service serving Tennessee.
- Primary customer action: request a fleet washing quote via website contact form.
- Audience: commercial fleet operators/managers seeking mobile fleet cleaning.
- SEO strategy: hub-and-spoke — 7 service pages + 1 service-areas hub + 3 city pages, all driven by data files and shared templates.

## Brand personality & voice

- Professional, direct, service-oriented.
- Customer-facing communication emphasizes speed of quoting and fleet-specific expertise.
- Phone remains primary direct contact channel alongside email.
- No fabricated locations, customers, contracts, or business claims; brand must stay separate from Clean It TN.

## Visual design & UX direction

- Stack: Vite + React (JSX) + Tailwind CSS + lucide-react icons; `react-router` imports (not react-router-dom) for SSR compatibility.
- Contact form fields preserved as-is; existing design not to be altered.
- Desktop header + footer gained "Service Areas" nav; mobile has a quick-nav row.
- GA4 tag (`gtag`, Measurement ID `G-ZWYVYT4261`) in `index.html`; Enhanced Measurement enabled.

## Decisions, constraints & rationale

- **Contact email**: `sales@getfleetcleantn.com` replaces all customer-facing instances of `quote@fleetcleantn.com`.
- **Form backend**: Supabase Edge Function (`contact-form`) using Resend API; `RESEND_API_KEY` as Supabase secret; sender = reply-to = sales@ address. Frontend fetch requires `Authorization: Bearer <anon key>` header; `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` required in env.
- **GA4**: `generate_lead` fires only after confirmed Resend delivery; useRef dedupe guard; only `currency`/`value` sent, no PII.
- **Phone**: `(629) 209-9274` — must be preserved.
- **Pre-rendering**: build-time SSR via Vite `ssrLoadModule` (`prerender.mjs`, `entry-server.tsx`, hydrateRoot in `main.tsx`); zero extra dependencies. Router lives in entry points, not `App.tsx`. Nested output `dist/<slug>/index.html` for all pages including `/go`.
- **ServicePage**: receives `service` as prop from `App.tsx` (static routes, no `useParams`/`Navigate`) — the earlier empty-SSR bug pattern to avoid.
- **SEO**: LocalBusiness/WebSite/FAQPage JSON-LD in homepage `@graph`; per-page Service + BreadcrumbList JSON-LD on service pages; per-page title/desc/canonical/OG/Twitter injected at pre-render. Sitemap: exactly 12 canonical URLs; `/go` excluded and noindexed (single noindex meta, base index,follow stripped for that build). No hash-anchor URLs.
- **/go**: protected outreach page, pre-rendered, URL parameters functional, excluded from sitemap/indexing.
- **404**: unknown URLs serve SPA shell via `_redirects` `/* /index.html 200` — known hosting-level limitation, deferred to Phase 7.
- **Validation**: `validate.mjs` in repo, extended to cover all pages; exits 0. Known limitation: no browser hydration/device testing possible in this environment — verify after deploy.
- **Do not** modify unrelated functionality, form, or visual design. Publish only with explicit approval.

## Open questions & assumptions

- Confirm Resend sender domain verification for `sales@getfleetcleantn.com` in Resend dashboard (cannot verify from code).
- Confirm production env vars (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`) are set in deployed frontend.
- Manual post-deploy verification still needed: browser hydration on new pages, real-device nav, GA4 DebugView for `generate_lead`, host-level direct-nav/refresh behavior.
- True HTTP 404 for unknown URLs remains unresolved (host config) — deferred to Phase 7.
- Phase 6 not started; architecture supports new cities/pages via data-file entries only. Nothing published.