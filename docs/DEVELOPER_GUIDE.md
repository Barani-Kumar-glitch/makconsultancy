# Developer Documentation

## Updating Website Content
All site content (divisions, services, products, solutions, industries, technologies, portfolio, case studies, blog posts, careers, testimonials, and partners) is typed and managed in:
- `frontend/src/data/fallbackData.ts`

## Adding New Pages or Routes
1. Add route entry to `frontend/src/App.tsx`.
2. Add the path to `ROUTES` in `frontend/prerender.mjs` so it is statically pre-rendered and included in `sitemap.xml`.

## Running Tests & Static Build
```bash
cd frontend
npm test
npm run build:ssg
```
