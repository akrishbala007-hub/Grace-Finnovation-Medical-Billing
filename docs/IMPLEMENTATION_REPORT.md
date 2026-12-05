# Website redesign, rebranding and SEO: implementation report

Branch: `redesign/brand-seo-2026` · Date: 5 December 2026

## 1. Summary

The site was redesigned and rebuilt inside the existing Next.js project (same framework, same hosting model). It now has:

- A navy, white and gold design with frosted-glass header and panels, and no scroll animations.
- 17 service and specialty pages, 4 company pages (Why choose us, How we work, HIPAA compliance, FAQ) and 14 articles; 43 URLs in the sitemap, with DME, mastectomy and compression garment billing given their own menu and homepage section.
- A blog ("Insights") with 8 original articles that cite CMS and payer policies.
- Unique titles, descriptions and canonical URLs on all 25 indexable pages, plus Open Graph and X (Twitter) cards.
- Schema.org JSON-LD: Organization, WebSite, ProfessionalService, Service, BreadcrumbList, BlogPosting and ItemList.
- One official brand spelling (**Grace Finovation Medical Billing**) on every page. The earlier spelling (**Grace Finnovation**) appears only in structured data (`alternateName`), not in page text.
- HIPAA compliance shown in the top bar, hero, a compliance section, service pages, About and footer. No SOC 2 claim is made, and no pricing is published.
- Permanent redirects from `www.` and from the old `gracefinnovationmedicalbilling.com` domain to `https://gracefinovationmedicalbilling.com`.
- A working, spam-protected contact form (sends email once a Resend key is added; until then it opens the visitor's email app).

`npm run lint` and `npm run build` both pass. All 25 sitemap URLs return 200, have exactly one H1 and the correct canonical, and all 32 internal links resolve.

## 2. Audit of the previous site

| Area | Finding | Impact |
| --- | --- | --- |
| Framework | Next.js 16 App Router, Tailwind CSS 4, deployed on Vercel | Kept |
| Metadata | Every page was a client component, so every page shared the homepage title and description | Google saw near-duplicate pages |
| Canonicals | None set | Duplicate-URL risk between `www` and the bare domain |
| Domain | Live site serves `gracefinovationmedicalbilling.com`, but metadata, sitemap and robots used `www.` | Mixed signals about the preferred domain |
| Sitemap | 7 URLs on the `www.` host | Service content was on one page only |
| Brand | Social image still read "Grace Finnovation"; `/apple-icon.png` referenced but missing | Inconsistent brand, 404 on icon |
| Claims | "99% clean claims", "$4.2M+ recovered", "200+ providers", "115 certified professionals", "24/7 support", "Top-rated", "2,000+ professionals" | Not verifiable; risky for a healthcare B2B brand |
| Leadership | The About page had a Managing Director section | Removed; leadership now shows the CEO only |
| Contact form | `mailto:` only, no spam protection, no business-email field | Lost leads on devices without a mail app |
| Performance | framer-motion on every page, looping animations, background image from a third-party host, Google Fonts fetched at build time | Heavier JS, layout shift risk, build fragility |
| Dead code | `LinkedInFeed.tsx` unused | Removed |

## 3. Changes made

**Design and components**
- New design tokens in `app/globals.css` (navy `#0f2a4d`, ink `#0a1b33`, gold `#d4a72c`, mist `#f2f5f9`), Plus Jakarta Sans for headings and Inter for body text, both self-hosted from npm (no Google Fonts request).
- New logo mark (gold "G" ending in a check), favicon, SVG icon, generated Apple touch icon and generated social image.
- New `Navbar` (glass header, "DME & garments" and "Services" menus, keyboard accessible, skip link, mobile menu), `Footer`, `ui.tsx` (page hero, breadcrumbs, FAQ, call-to-action band), `ClaimLedger` hero visual, `ContactForm`, `RichText`, `LegalPage`, `JsonLd`.
- Removed framer-motion, clsx and tailwind-merge. Motion is limited to hover and menu states and respects reduced-motion settings.

**Pages**
- Homepage: hero, who we serve, specialties (DME, mastectomy, compression), services, six-step billing process, why choose us, FAQ, insights, consultation call to action.
- `/services` hub and 9 service pages from `lib/services.ts`, each with intro, what is included, common challenges, how we solve them, a policy note or code table where useful, benefits, FAQs, related services, related articles and a contact panel.
- `/blog` and 8 articles from `lib/blog.ts`.
- About (company details, brand-name history, leadership, how we work), Contact, Privacy, Terms, Cookies and a custom 404.

**SEO and infrastructure**
- `lib/site.ts` holds the single copy of the name, domain and contact details.
- `lib/seo.ts` builds per-page metadata with canonicals; `lib/schema.ts` builds JSON-LD.
- `app/sitemap.ts` lists all pages from the content files; `app/robots.ts` allows everything except `/api/`.
- `next.config.ts`: host redirects, legacy path redirects, security headers, AVIF/WebP images, `X-Powered-By` removed.
- `app/api/contact/route.ts`: validation, honeypot, minimum fill time, per-IP rate limit, Resend email delivery via environment variables.
- GA4 (G-MSZJKC5FDW) kept, now loaded after the page is interactive; a `generate_lead` event fires when the form is sent.
- Google Search Console HTML verification file and meta tag kept.

## 4. Pages, titles and descriptions

Titles use the template `%s | Grace Finovation`.

| URL | Title | Description |
| --- | --- | --- |
| `/` | Grace Finovation Medical Billing \| Medical Billing & RCM | Billing and RCM for US providers, specializing in DME, mastectomy and compression garments and behavioral health |
| `/services` | Medical Billing & RCM Services | Hub of all services |
| `/services/dme-billing` | DME Medical Billing Services for DME Suppliers | Eligibility, prior authorizations, HCPCS and modifiers, claims, denials, AR |
| `/services/mastectomy-billing` | Mastectomy Bra & Breast Prosthesis Billing | Bras, breast prostheses, camisoles, L-codes, RT/LT, documentation |
| `/services/compression-garment-billing` | Compression & Lymphedema Garment Billing | Lymphedema garments, stockings, wraps, verification, claims |
| `/services/behavioral-health-billing` | Behavioral Health & Mental Health Billing | VOB, authorizations, psychotherapy and telehealth coding |
| `/services/medical-billing` | Medical Billing Services for US Practices | Charge entry to payment posting and AR |
| `/services/ar-follow-up-denial-management` | AR Follow-up & Denial Management Services | Aged claims, appeals, root-cause fixes |
| `/services/insurance-verification` | Insurance Verification & VOB Services | Coverage, limits, authorizations, network status |
| `/services/revenue-cycle-management` | Revenue Cycle Management (RCM) Services | End-to-end RCM and reporting |
| `/services/provider-credentialing` | Provider Credentialing & Payer Enrollment | CAQH, PECOS, Medicaid, commercial, renewals |
| `/about` | About Grace Finovation Medical Billing | Company, earlier spelling, location |
| `/contact` | Contact Us for a Free Billing Consultation | Phone and form |
| `/blog` | Medical Billing Insights & Guides | Article index |
| `/blog/*` | One per article | One per article |

Full text of every title and description is in `lib/services.ts`, `lib/blog.ts` and each page file. All descriptions are 160 characters or fewer.

## 5. Structured data

| Type | Where | Notes |
| --- | --- | --- |
| Organization | Every page | Name, `alternateName` (Grace Finovation, Grace Finnovation Medical Billing, Grace Finnovation), logo, address, phone, email, LinkedIn |
| WebSite | Every page | Same alternate names |
| ProfessionalService | Homepage | Address in Coimbatore, area served United States, topics |
| Service | Each service page | Provider linked to the Organization |
| BreadcrumbList | Every inner page | Matches the visible breadcrumb |
| BlogPosting | Each article | Published and modified dates |
| ItemList | `/services` | All service pages |

Not added on purpose: **FAQPage** (Google limits FAQ rich results to well-known government and health sites, so this site is not eligible; the FAQs are still visible on the pages), and any **Review, AggregateRating, certification or award**, because none were provided.

After deploying, test a few URLs in Google's Rich Results Test and the Schema.org validator.

## 6. Technical SEO checklist

| Item | Status |
| --- | --- |
| Unique title and description per page | Done, checked by crawl, no duplicates |
| Canonical URLs on the official domain | Done on all 25 pages |
| XML sitemap | `/sitemap.xml`, 25 URLs |
| robots.txt | Allows all, blocks `/api/`, points to sitemap |
| Clean URL structure | `/services/<service>`, `/blog/<article>` |
| Open Graph and X cards | Done, with generated 1200×630 image |
| Image alt text | All images have alt text; decorative icons are hidden from screen readers |
| Breadcrumbs | Visible and in structured data on inner pages |
| Internal linking | Navigation, related services, related articles, in-article links |
| Heading hierarchy | One H1 per page, H2 sections, H3 items |
| Mobile-first | Responsive layouts checked at 390 px and 1440 px |
| Core Web Vitals | Static pages, self-hosted fonts with `swap`, no animation library, no third-party images, `next/image` for photos |
| HTTPS and redirects | 308 redirects from `www.` and the old domain (verified with Host headers); HSTS header |
| 404 page | Custom, with links to key pages |
| Security headers | nosniff, referrer policy, frame options, permissions policy, HSTS |

## 7. Brand search strategy

- **Official spelling everywhere:** Grace Finovation Medical Billing (name, titles, schema, footer, social image).
- **Earlier spelling, without explanation on the page:** "Grace Finnovation Medical Billing" and "Grace Finnovation" are listed only in the Organization and WebSite `alternateName` fields of the structured data. Visitors never see them, but Google can connect searches for either spelling to this company.
- **Old domain:** requests to `gracefinnovationmedicalbilling.com` redirect permanently to the official domain, once that domain is attached to the Vercel project (see section 8).
- **Grace Finnovation Private Limited:** not used anywhere, because it is a different registered name.
- **Off-site consistency (manual):** update the LinkedIn company page name to "Grace Finovation Medical Billing" and use the same name, phone, email and website on every directory listing.

## 7a. Reference site: infohubconsultancy.com

Structure and SEO patterns taken from the reference (no text or images copied):

- Top utility bar with the HIPAA badge, US phone and email.
- Light hero with a real photo, the HIPAA badge and two calls to action ("Book a consultation", "Get a quote").
- A compliance section right under the hero.
- A service grid, an eight-step revenue cycle process, and an in-house vs offshore vs US vendor comparison table.
- An outsourcing landing page (`/services/medical-billing-outsourcing`) targeting "medical billing outsourcing" and "offshore medical billing company in India".
- Homepage title targeting "offshore medical billing company".
- A specialties menu, a longer FAQ (safety of offshore billing, EHRs, onboarding) and a contact block.

Not copied, because there is nothing true to show yet: SOC 2, review-site badges (Google, Clutch, G2), testimonials, client or EHR vendor logos, HBMA or AAPC membership, and staff statistics. Add these only when you have them.

## 8. Deployment (Vercel, existing domain)

1. Review and merge the pull request into `main`. Vercel builds and deploys automatically as before. Use the preview deployment link on the pull request to check the site first.
2. In Vercel, open **Project > Settings > Domains**:
   - Make `gracefinovationmedicalbilling.com` the primary domain.
   - Keep `www.gracefinovationmedicalbilling.com` attached (the app redirects it).
   - Add `gracefinnovationmedicalbilling.com` and `www.gracefinnovationmedicalbilling.com` if you still own them, and point their DNS to Vercel as Vercel instructs. The app redirects them to the official domain.
3. Optional, for the contact form to send email directly: create a Resend account, verify the domain `gracefinovationmedicalbilling.com`, and add `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` (see `.env.example`) under **Settings > Environment Variables**. Redeploy. Until then, the form opens the visitor's email app with the message filled in.
4. After deploying, open `/sitemap.xml`, `/robots.txt`, a service page and the contact form on your phone, and send yourself a test message.

## 9. Google Search Console and GA4

**Search Console**
1. Add a **Domain property** for `gracefinovationmedicalbilling.com` (Search Console > Add property > Domain). Verify it with the DNS TXT record Google gives you, at your domain registrar. A Domain property covers `www` and the bare domain together. The existing HTML file and meta tag verification stay in place as a backup.
2. Go to **Sitemaps** and submit `https://gracefinovationmedicalbilling.com/sitemap.xml`.
3. Use **URL Inspection** on the homepage and the three DME pages and click **Request indexing**.
4. If you still own the old domain: add it as a second property, verify it, then use **Settings > Change of address** on the old property to tell Google it moved to the new domain. This works only after the 301/308 redirects are live.
5. After 1 to 2 weeks, check **Pages** (indexing) for "Duplicate without user-selected canonical" or "Not found (404)" entries, and **Enhancements** for structured data errors.

**Google Analytics 4**
1. The site already sends data to property `G-MSZJKC5FDW`. Confirm in GA4 > Reports > Realtime after deploying.
2. In GA4 > Admin > Events, mark `generate_lead` as a **key event**, so contact form submissions show as conversions.
3. Link GA4 to Search Console (GA4 > Admin > Product links > Search Console links) to see search queries in GA4.

## 10. Content I removed or changed, and why

These statements were removed because they cannot be verified from the repository. Add any of them back only if you can support them with records:

- "99% clean claims", "99.2% claim acceptance rate", "98% clean claim rate"
- "$4.2M+ revenue recovered", "25% revenue increase"
- "200+ providers supported", "Join hundreds of US providers"
- "115 certified professionals", "Certified AAPC coders ensuring 99% accuracy"
- "24/7 support", "Top-rated", "leading", "premier", "Join 2,000+ healthcare professionals"
- "15+ years experience" badge on the leadership photo

The credentialing checklist email form on the old homepage was replaced by the full Provider Credentialing service page and the contact form.

## 11. Items that need your decision or access

1. **WhatsApp.** Set `whatsapp` in `lib/site.ts` (digits only) to show the button on the Contact page.
2. **Office address.** The Coimbatore address from the old site is used in the footer, Contact page and structured data. Confirm it is current.
3. **Contact form email:** Resend account and environment variables (section 8, step 3).
4. **Domains:** attach the old domain and `www` in Vercel (section 8, step 2).
5. **Search Console and GA4** setup steps in section 9 need your Google account.
6. **Legal pages.** Have the rewritten Privacy, Terms and Cookie pages reviewed by a lawyer.
7. **Proof:** real testimonials, review profiles (Google, Clutch), case studies and certifications such as AAPC credentials would strengthen the site the way they do on the reference site.

## 11a. Content added in the third round

- **Homepage:** CEO photo replaced by a claim-worklist illustration; added "Payers we bill" strip and a behavioral health specialties section.
- **About:** rewritten with who we are, why we exist, what we do, mission, vision, values, a new CEO biography, team roles and security summary.
- **New specialty pages:** mental health billing, substance use disorder billing, telehealth billing.
- **New service pages:** prior authorization, medical coding, payment posting, claim submission.
- **New company pages:** `/why-choose-us`, `/how-we-work`, `/hipaa-compliance`, `/faq`, linked from a new Company menu.
- **New articles:** behavioral health telehealth billing, DME prior authorization, insurance credentialing for therapists, Medicare enrollment for counselors and MFTs, SUD IOP/PHP billing basics, and denial codes (CARC/RARC).
- Pricing and SOC 2 are not mentioned anywhere.

## 12. Editing content later

- Contact details, brand name and domain: `lib/site.ts`
- Service pages: `lib/services.ts` and `lib/services-more.ts` (each entry is one page)
- Articles: `lib/blog.ts` and `lib/blog-more.ts` (add an entry to publish a new article; it is added to the sitemap automatically)
- Navigation: `lib/nav.ts`
- Colors and fonts: `app/globals.css`

## Logo (wordmark)

The site uses the new wordmark: "grace fin" + a gold check coin + "vation", with "medical billing" underneath, in Manrope ExtraBold converted to outlines.

- Header and footer: `public/brand/grace-finovation-logo.svg` (light backgrounds) and `grace-finovation-logo-white.svg` (navy backgrounds), rendered by `components/Logo.tsx`.
- Favicon, app icon and Apple touch icon: the gold check coin on a navy tile (`app/icon.svg`, `app/favicon.ico`, `app/apple-icon.tsx`).
- Social share image: `app/opengraph-image.tsx` draws the wordmark from `lib/brand-paths.ts`.
- To regenerate every file, run `scripts/brand/build_logo.py` (instructions at the top of the script).
