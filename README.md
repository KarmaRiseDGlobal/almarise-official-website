# AlmaRise D Brand

Official bilingual website for **AlmaRise D Brand**, the owned sustainable fashion and lifestyle label of **KarmaRise D Global** (operated by `Karmarise Global LLP`), serving individual wardrobes (B2C) and independent retail boutiques (B2B) across Spain and the rest of Europe.

The brand spans three lines crafted in India:

- **AlmaRise D Reborn:** One-of-a-kind everyday garments cut from treasured Indian sarees.
- **AlmaRise D Organic:** Garments made with organic dyes and plant or fruit-waste fabrics such as sugarcane, orange, banana, and pineapple, among others.
- **AlmaRise D Home Decor:** Natural textile pieces for living spaces.

## Stack

- **Framework:** Next.js 16 (App Router, Cache Components, Partial Prefetching, TypeScript)
- **UI and motion:** React 19, Tailwind CSS v4, GSAP, `next/font/google` (`Syne` and `Jost`)
- **Deployment:** Cloudflare Workers via `@opennextjs/cloudflare` and Wrangler
- **Package manager:** `pnpm`

## Bilingual routes

English (`en-GB`) is served at `/` and Peninsular Spanish (`es-ES`) is served under `/es` with full route, `hreflang`, and metadata parity:

- `/` and `/es`: Coming soon showcase and B2C / B2B early-list intake
- `/about` and `/es/about`: Brand story, saree circle, and studio craft
- `/karmarise` and `/es/karmarise`: Parent company overview and B2B manufacturing programmes
- `/legal-notice` and `/es/legal-notice`: Statutory legal notice
- `/privacy-policy` and `/es/privacy-policy`: GDPR, LOPDGDD, and India DPDP Act privacy policy
- `/cookie-policy` and `/es/cookie-policy`: Technical storage and cookie disclosures
- `/terms` and `/es/terms`: Website terms of use
- `/api/early-list`: Early-list and boutique enquiry endpoint
- `/sitemap.xml` and `/robots.txt`: Localized XML sitemap and crawler rules

## Environment variables

Copy `.env.example` to `.env.local` for local development or configure secrets in Cloudflare Workers:

- `NEXT_PUBLIC_SITE_URL`: Canonical origin (defaults to `https://almarisedbrand.com`)
- `BREVO_API_KEY`: Brevo v3 API key for contact sync and events
- `BREVO_LIST_ID_ALMARISE_EN`, `BREVO_LIST_ID_ALMARISE_ES`, `BREVO_LIST_ID_EN`, `BREVO_LIST_ID_ES`, `BREVO_LIST_ID`: Optional numeric Brevo list IDs
- `RESEND_API_KEY`: Resend API key for internal notifications and visitor confirmations
- `RESEND_FROM_EMAIL`: Verified sender address for outbound emails
- `CONTACT_TO_EMAIL`: Internal intake recipient (defaults to `hola@karmarisedglobal.com`)

## Commands

```bash
pnpm dev              # Start local Next.js development server
pnpm lint             # Run ESLint
npx tsc --noEmit      # Run TypeScript type check
pnpm build            # Build production Next.js bundle
pnpm cf:build         # Build OpenNext Cloudflare Worker bundle
pnpm preview          # Build and preview locally on Wrangler
pnpm deploy           # Build and deploy to Cloudflare Workers
```

## Documentation

- [PRODUCT.md](PRODUCT.md): Product scope, audiences, constraints, and accessibility rules
- [CONTEXT.md](CONTEXT.md): Domain vocabulary and public copy guardrails
- [DESIGN.md](DESIGN.md): Color tokens and typography system
- [LANGUAGE.md](LANGUAGE.md), [ALMA.md](ALMA.md), and [SHIRISH.md](SHIRISH.md): Founder voices and `en-GB` / `es-ES` localization standards
