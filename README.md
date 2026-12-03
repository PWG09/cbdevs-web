# C.B.devs Web

Official public website migration from Firebase Hosting to Next.js/Vercel.

## Stack
- Next.js + TypeScript
- Vercel
- Supabase PostgreSQL
- Stripe (for future billing flows)

## Local
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase
Run `supabase/schema.sql` in the SQL editor, then configure the Vercel environment variables.

Never commit `.env.local` or service-role credentials.

## Contact form → CBDEVS Admin leads

`/contacto` posts to `/api/inquiries`, which validates the request, checks the origin, drops bot submissions (honeypot + minimum fill time) and calls the central Supabase function `cbdevs_submit_inquiry` with the server-only service-role key. That function rate-limits by a keyed hash of the visitor IP (5 per hour), ignores 10-minute duplicates and stores the lead in `cbdevs_inquiries`, where the team works it from **Leads** in CBDEVS Admin.

Requires the `cbdevs-database` migration `20261019201500_cbdevs_leads_crm.sql` to be applied first.

Server-only variables: `CBDEVS_CENTRAL_SUPABASE_URL`, `CBDEVS_CENTRAL_SUPABASE_SERVICE_ROLE_KEY`, optional `CBDEVS_INQUIRY_HASH_SECRET` and `CBDEVS_WEB_ALLOWED_ORIGINS` (see `.env.example`).

Unit tests: `npm test` (Node 22.18+).

## Ads: landing pages, attribution and conversions

- **Landing pages per ad group:** `/servicios/sitios-web`, `/servicios/sistemas-a-medida`, `/servicios/automatizacion` (copy in `lib/landings.ts`). Their buttons open `/contacto?servicio=<slug>` with the service preselected.
- **Attribution:** on any page, `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid`, the landing path and the referring host are stored in the browser for 90 days (`lib/attribution.ts`) and sent with the contact form. The server re-sanitizes them; CBDEVS Admin shows them under **Origen**. A newer campaign click replaces an older one; organic and direct revisits never erase a paid click.
- **Conversions:** a lead accepted by `/api/inquiries` fires GA4 `generate_lead`, the Google Ads lead conversion and Meta `Lead`; WhatsApp clicks fire `contact` / Meta `Contact`. No name, email, phone or message is sent to ad platforms.
- **Consent:** Google tags use Consent Mode v2 (cookieless until accepted); the Meta pixel loads only after acceptance. The banner and the footer «Cookies» link appear only when a tag is configured.
- Configure with the `NEXT_PUBLIC_*` variables in `.env.example`. The CSP adds Google/Meta hosts only for configured tags, so **redeploy after changing them**.
- Tag ad links with UTMs, e.g. `https://cbdevstudio.com/servicios/sitios-web?utm_source=google&utm_medium=cpc&utm_campaign=sitios-web-cdmx`. Google Ads adds `gclid` automatically when auto-tagging is on; Meta adds `fbclid`.

## Migration
Firebase remains the legacy source until data and admin flows are migrated and verified. Do not delete the Firebase project before the cutover is complete.
