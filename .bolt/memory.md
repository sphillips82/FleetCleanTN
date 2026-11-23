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