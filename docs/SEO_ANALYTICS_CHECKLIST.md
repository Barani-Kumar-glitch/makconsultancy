# SEO Checklist & Analytics Setup Guide

## Technical SEO Implemented
- [x] Pre-rendered static HTML for 36 public routes (`frontend/prerender.mjs`)
- [x] Unique H1, meta title, meta description, canonical URL, `hreflang="en"` & `x-default`, Open Graph, and Twitter Cards on every page (`SeoHead.tsx`)
- [x] JSON-LD Structured Data: `Organization`, `LocalBusiness`, `Service`, `Product`, `Article`, `BreadcrumbList`, `FAQPage` (`src/lib/seo.ts`)
- [x] Static `sitemap.xml` and `robots.txt` inside `frontend/public/` and `frontend/dist/`
- [x] Semantic HTML5 landmarks, keyboard focus states, and WCAG 2.1 AA contrast

## Google Search Console & Bing Webmaster Setup
1. Set `VITE_GOOGLE_SITE_VERIFICATION` and `VITE_BING_VERIFICATION` in `.env`.
2. Rebuild static bundle (`npm run build:ssg`).
3. Submit `https://makconsultancyservices.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

## Google Analytics 4 & Google Tag Manager
1. Set `VITE_GA4_MEASUREMENT_ID` and `VITE_GTM_CONTAINER_ID` in `.env`.
2. Conversion events tracked in `src/lib/analytics.ts`: `form_submission`, `demo_request`, and `whatsapp_click`.
