# Grace Finovation Medical Billing website

Source for [gracefinovationmedicalbilling.com](https://gracefinovationmedicalbilling.com), the website of Grace Finovation Medical Billing (formerly written Grace Finnovation Medical Billing).

Built with Next.js (App Router), React and Tailwind CSS, and deployed on Vercel.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
```

## Where things live

| What | File |
| --- | --- |
| Business name, domain, phone, email, address | `lib/site.ts` |
| Service pages (`/services/...`) | `lib/services.ts` |
| Articles (`/blog/...`) | `lib/blog.ts` |
| Header and footer links | `lib/nav.ts` |
| Colors, fonts, shared styles | `app/globals.css` |
| Metadata helper and structured data | `lib/seo.ts`, `lib/schema.ts` |
| Sitemap and robots | `app/sitemap.ts`, `app/robots.ts` |
| Domain and legacy redirects, security headers | `next.config.ts` |
| Contact form endpoint | `app/api/contact/route.ts` |

## Environment variables

The contact form can send email through [Resend](https://resend.com). Set these in Vercel, never in the repository (see `.env.example`):

- `RESEND_API_KEY`
- `CONTACT_FROM_EMAIL`
- `CONTACT_TO_EMAIL` (optional)

Without them, the form opens the visitor's email app with the message filled in.

## Deployment

Merging to `main` deploys to Vercel. Domain setup, Search Console and GA4 steps are in [`docs/IMPLEMENTATION_REPORT.md`](docs/IMPLEMENTATION_REPORT.md).
