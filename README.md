# MAK Consultancy Services — Static Corporate Website

Standalone, pre-rendered static corporate website for **MAK Consultancy Services** — an end-to-end technology solutions provider covering Software Development, AI & Business Automation, SaaS & Proprietary Products, Cloud & Managed IT, and IT Consulting & Digital Transformation.

---

## Tech Stack
- **Frontend:** React 18, Vite, TypeScript, React Router, Tailwind CSS, Framer Motion, React Helmet Async
- **SEO Pre-rendering:** Node SSR static route generator (`frontend/prerender.mjs`) emitting full HTML + meta/OG tags + JSON-LD + `sitemap.xml`

---

## Project Structure
```text
MakConsultancy/
├── .env.example
├── .github/workflows/ci-cd.yml
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DEVELOPER_GUIDE.md
│   └── SEO_ANALYTICS_CHECKLIST.md
└── frontend/
    ├── package.json
    ├── vite.config.ts
    ├── prerender.mjs
    ├── public/
    │   ├── mak-icon.png
    │   ├── mak-logo.png
    │   ├── robots.txt
    │   └── sitemap.xml
    └── src/
        ├── assets/mak-logo.png
        ├── components/
        ├── data/fallbackData.ts
        ├── lib/
        ├── pages/
        ├── tests/
        └── types/
```

---

## Local Development & Static Build
```bash
cd frontend
npm install
npm run dev         # Start local dev server at http://localhost:5173/
npm test            # Run Vitest unit & route tests
npm run build:ssg   # Typecheck, bundle, pre-render 36 SEO HTML routes + sitemap.xml into dist/
npm run preview     # Preview built static site locally
```

Deploy `frontend/dist/` directly to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static web host.
