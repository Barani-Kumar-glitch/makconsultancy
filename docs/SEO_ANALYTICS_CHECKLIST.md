# SEO & GEO Checklist & Action Guide (`makconsultancyservices.com`)

## Implemented in Code (Technical SEO, GEO & Structured Data)
- [x] Pre-rendered static HTML for all public routes (`frontend/prerender.mjs`)
- [x] XML `sitemap.xml` with `<lastmod>` timestamps and prioritized URLs (`frontend/public/sitemap.xml` & `frontend/dist/sitemap.xml`)
- [x] Crawler-friendly `robots.txt` explicitly welcoming `Googlebot`, `Bingbot`, `OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, and `Applebot` (`frontend/public/robots.txt`)
- [x] AI-readable `llms.txt` and `llms-full.txt` summaries (`frontend/public/llms.txt`, `frontend/public/llms-full.txt`)
- [x] Canonical URLs, `hreflang="en"` & `x-default`, `robots` max-snippet/max-image-preview directives, `og:image`, `twitter:image`, and verification meta tags (`frontend/src/components/seo/SeoHead.tsx`)
- [x] Rich JSON-LD Structured Data (`WebSite` with `makconsultancyservices.com` `alternateName`, `Organization`, `LocalBusiness` with `GeoCoordinates` & `hasMap`, `Service`, `Product` with `Offer`, `Article`, `BreadcrumbList`, `FAQPage`) (`frontend/src/lib/seo.ts`)
- [x] GEO formatting: question-based H2/H3 headings with concise 2–3 sentence direct answers, scannable comparison tables, and verified leadership/contact trust signals (`HomePage.tsx`, `AboutPage.tsx`, `ProductsHubPage.tsx`, `SolutionsPage.tsx`)
- [x] GA4 `gtag.js` integration (`SeoHead.tsx` + `src/lib/analytics.ts`)

## External Actions Required Outside the Codebase
1. **Verify Search Console & Bing Webmaster Tools**: Add `GOOGLE_SITE_VERIFICATION` and `ORIGIN_BING_VERIFICATION` to `.env`, redeploy (`npm run build:ssg`), verify `https://makconsultancyservices.com`, and submit `https://makconsultancyservices.com/sitemap.xml`.
2. **Claim & Verify Google Business Profile**: Claim the Chennai location (`155, Spic Nagar, C Block, Sarathy Nagar, Velachery, Chennai, Tamil Nadu-600042`, `+91 9176371996`, `makconsultancyservice@gmail.com`, `https://makconsultancyservices.com`) and request genuine client reviews.
3. **Off-Site Mentions & Quality Backlinks**: List MAK Consultancy Services on industry directories (Clutch, GoodFirms, LinkedIn Company Page, GitHub, YouTube, Reddit/dev communities) and link back to `https://makconsultancyservices.com`.
4. **Refresh Content & Monitor Citations**: Update case study metrics/dates quarterly and test target queries in Google AI Overviews, ChatGPT Search, and Perplexity alongside Search Console impressions/clicks.
