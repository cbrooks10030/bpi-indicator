# BPI Trades websites

One Next.js repo that serves two sites:

| Site | Domain | Variant | What it is |
| --- | --- | --- | --- |
| Main site | bpitrades.com | `NEXT_PUBLIC_SITE_VARIANT=main` | Hero, features, testimonials, pricing, FAQ + AI assistant, email capture, Terms/Privacy |
| SEO page | bpifractalindicator.com | `NEXT_PUBLIC_SITE_VARIANT=seo` | Keyword landing page + Fractal Model explainer, CTA to main pricing |

Both domains link to each other. Every swappable value (domains, checkout URLs, prices, badges, social handles,
support email, OG image paths) lives in **`src/config.ts`**.

Screenshots: [`docs/screenshots/`](docs/screenshots).

## Stack & why not `output: "export"`

Next.js 15 (App Router) + Tailwind CSS 4. Every page is prerendered as static HTML at build time (`○` in the build
output). A pure static export isn't used because three features need server code: `/api/faq`, `/api/subscribe`
and `/api/confirm`. On Vercel these run as serverless functions on the free (Hobby) tier.

## Local development

```bash
cd website
cp .env.example .env      # fill in what you have; everything degrades gracefully when empty
npm install
npm run dev               # main site  → http://localhost:3000
npm run dev:seo           # SEO page   → http://localhost:3001
```

Production check: `npm run build && npm start` / `npm run build:seo && npm run start:seo`.
Other scripts: `npm run lint`, `npm run typecheck`, `npm test` (rate limit + FAQ fallback + provider selection).

## Environment variables (`.env`, never committed)

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_SITE_VARIANT` | `main` or `seo` |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Email list storage + FAQ rate limiting (server-only) |
| `RESEND_API_KEY`, `EMAIL_FROM` | Double opt-in confirmation email |
| `IP_HASH_SALT` | Salt for hashing visitor IPs (raw IPs are never stored) |
| `LLM_PROVIDER` | `openai`, `anthropic` or `none` |
| `OPENAI_API_KEY`, `OPENAI_MODEL`, `OPENAI_BASE_URL` | OpenAI or any OpenAI-compatible API (Groq, OpenRouter, DeepSeek…) |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_MODEL` | Anthropic |

## Email capture (Supabase + Resend, double opt-in)

1. Create a free Supabase project. In **SQL Editor** run [`supabase/schema.sql`](supabase/schema.sql). It creates
   `subscribers`, `rate_limits` and the `rate_limit_hit()` function, with RLS on so only the server can access them.
2. Copy **Project URL** and the **service_role** key (Settings → API) into `SUPABASE_URL` / `SUPABASE_SERVICE_ROLE_KEY`.
3. Create a free Resend account (3,000 emails/month), verify `bpitrades.com` (add the DNS records it shows), create an
   API key → `RESEND_API_KEY`, and set `EMAIL_FROM="BPI Trades <hello@bpitrades.com>"`.

Flow: the form POSTs to `/api/subscribe` → a row is stored with a hashed one-time token → Resend sends a confirm link
→ `/api/confirm?token=…` sets `confirmed_at` and redirects to `/subscribed` (links expire after 48 h). Only rows with
`confirmed_at` set are confirmed subscribers. Signups are capped at 5 per IP per day, with a honeypot field for bots.

## FAQ assistant (`/api/faq`)

- Answers come only from [`src/content/faq-knowledge.json`](src/content/faq-knowledge.json). The 8 FAQ
  accordion items on the page are read from the same file, so edit it once.
- Provider-adapter pattern: [`src/lib/llm/`](src/lib/llm) has one adapter per provider behind the `LLMProvider`
  interface. `LLM_PROVIDER` picks one. To add a provider, write an adapter and add a `case` in `index.ts`.
- **Fallback:** if no provider is configured, the provider errors, the question isn't covered, or the visitor hits the
  limit, the widget shows the support email from `config.ts`.
- **Rate limit:** 20 questions per IP per UTC day, counted atomically in Supabase (`rate_limits`). Without Supabase it
  falls back to an in-memory counter, which is per-instance and only suitable for local dev.

## Deploying to Vercel (both domains, free tier)

Create **two Vercel projects from the same Git repo**:

| Setting | Project 1: `bpi-trades` | Project 2: `bpi-fractal-indicator` |
| --- | --- | --- |
| Root Directory | `website` | `website` |
| Framework preset | Next.js (auto) | Next.js (auto) |
| Env vars | `NEXT_PUBLIC_SITE_VARIANT=main` + all Supabase/Resend/LLM vars | `NEXT_PUBLIC_SITE_VARIANT=seo` (nothing else needed) |
| Domains | `bpitrades.com`, `www.bpitrades.com` | `bpifractalindicator.com`, `www.bpifractalindicator.com` |

Steps for each project: Vercel → **Add New → Project** → import the repo → set **Root Directory** to `website` →
add the env vars → **Deploy**. Then **Settings → Domains** → add the domain and create the DNS records Vercel shows
(an `A` record to `76.76.21.21` for the apex and a `CNAME` to `cname.vercel-dns.com` for `www`). Redeploy after
changing env vars.

On the SEO project, `/terms` and `/privacy` permanently redirect to the main domain.

## SEO

- Per-domain `<title>`, description, keywords, canonical, OpenGraph and Twitter tags are set in `src/app/layout.tsx`.
- `sitemap.xml` and `robots.txt` are generated per variant (`src/app/sitemap.ts`, `src/app/robots.ts`).
- OpenGraph images are placeholders: replace `public/og/og-main.png` and `public/og/og-seo.png` (1200×630).
- The SEO page has `SoftwareApplication` JSON-LD with the three offers.
- After launch, add both domains to Google Search Console and submit each `sitemap.xml`.

## Privacy-friendly analytics (Umami or Plausible)

Both are cookie-free, so no cookie banner is needed. Use one site per domain.

**Umami Cloud (free Hobby plan)**: create a website for each domain, then add the script it gives you to
`src/app/layout.tsx` inside `<head>` with `next/script`:

```tsx
import Script from "next/script";
// inside <html>: <head><Script defer src="https://cloud.umami.is/script.js" data-website-id="YOUR-ID" strategy="afterInteractive" /></head>
```

Use a different website ID per variant (e.g. `siteVariant === "seo" ? "id-seo" : "id-main"`). Umami can also be
self-hosted free on Vercel + Supabase.

**Plausible (paid, or self-hosted Community Edition)**:
`<Script defer data-domain="bpitrades.com" src="https://plausible.io/js/script.js" />`, using `data-domain` per variant.

Track checkout clicks by adding `data-umami-event="checkout-quarterly"` (Umami) or a Plausible custom event to the
pricing buttons in `src/components/MainLanding.tsx`.

## Before launch: TODO checklist

- [ ] Real checkout URLs, domains, socials and support email in `src/config.ts`
- [ ] Real testimonials in `src/content/testimonials.ts`, then remove the "Placeholder testimonials" badge
- [ ] Final FAQ answers in `src/content/faq-knowledge.json`
- [ ] Real indicator screenshots in place of `src/components/ChartMockup.tsx`
- [ ] OG images in `public/og/`
- [ ] Lawyer-reviewed Terms and Privacy (`src/app/terms`, `src/app/privacy`)

## Lighthouse (local production build, before launch)

| Page | Performance | Accessibility | Best practices | SEO |
| --- | --- | --- | --- | --- |
| Main, mobile | 100 | 100 | 96* | 100 |
| Main, desktop | 100 | 100 | 96* | 100 |
| SEO, mobile | 99 | 100 | 96* | 100 |
| SEO, desktop | 100 | 100 | 96* | 100 |

\* The only best-practices finding was a missing favicon. That was fixed after the run by adding `src/app/icon.svg`.
