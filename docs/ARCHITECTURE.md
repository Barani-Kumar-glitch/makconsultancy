# Architecture Overview — MAK Consultancy Services (Static)

## Static Pre-Rendered Architecture

```mermaid
flowchart LR
    U[Visitor / Crawler] --> CDN[Static CDN / Edge Host]
    CDN -->|Pre-rendered HTML + Assets| Dist[frontend/dist/]
    Dist -->|Hydrated SPA| React[React 18 + Router + Framer Motion]
    React -->|Optional Form Webhook| FormHook[VITE_FORM_ENDPOINT / Mailto / WhatsApp]
    React -->|Conversion Events| GA[GA4 / GTM]
```

## Key Architectural Decisions
1. **Zero Backend Runtime Dependency:** All catalog, division, service, product, solution, industry, technology, portfolio, case study, blog, career, testimonial, and partner data live in typed TypeScript data (`frontend/src/data/fallbackData.ts`).
2. **Full SEO Pre-Rendering:** `frontend/prerender.mjs` renders 36 routes via `src/entry-server.tsx`, injecting page-specific `<title>`, `<meta>`, Open Graph, canonical links, JSON-LD schemas, and `sitemap.xml` into `frontend/dist/`.
3. **Static Lead Routing:** Every form validates inputs client-side, saves submissions locally in `localStorage`, optionally posts to `VITE_FORM_ENDPOINT`, and provides pre-filled Email & WhatsApp dispatch buttons.
