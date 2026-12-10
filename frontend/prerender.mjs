/**
 * Pre-renders all public routes to static HTML inside dist/ so crawlers receive full HTML + SEO meta + JSON-LD.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, "dist");
const publicDir = path.resolve(__dirname, "public");
const ssrEntry = pathToFileURL(path.resolve(__dirname, "dist-ssr/entry-server.js")).href;
const SITE_URL = (process.env.VITE_SITE_URL || "https://makconsultancyservices.com").replace(/\/$/, "");

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/software-development",
  "/services/software-development/web-applications",
  "/services/ai-automation",
  "/services/ai-automation/ai-chatbots",
  "/services/saas-products",
  "/services/cloud-managed-it",
  "/services/it-consulting",
  "/products",
  "/products/mak-pulseops-erp",
  "/products/mak-assistai",
  "/products/mak-stayflow",
  "/solutions",
  "/solutions/automate-operations",
  "/solutions/scale-your-platform",
  "/solutions/secure-your-infrastructure",
  "/solutions/launch-a-digital-product",
  "/industries",
  "/industries/hospitality-resorts",
  "/industries/food-beverage",
  "/technologies",
  "/portfolio",
  "/case-studies",
  "/case-studies/mslotus-resorts-inn",
  "/case-studies/pepper-cloude-restaurant",
  "/blog",
  "/blog/why-businesses-move-to-cloud-native-architecture",
  "/blog/how-ai-automation-reduces-operational-costs",
  "/blog/choosing-django-for-enterprise-applications",
  "/blog/digital-transformation-roadmap-for-smes",
  "/blog/building-saas-product-from-mvp-to-scale",
  "/careers",
  "/partnerships",
  "/contact",
];

async function main() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
  const { render } = await import(ssrEntry);

  for (const route of ROUTES) {
    const { html, head } = render(route);
    const outHtml = template
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);

    const filePath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, outHtml, "utf-8");
  }

  const sitemapUrls = ROUTES.map(
    (route) => `  <url><loc>${SITE_URL}${route === "/" ? "" : route}</loc><priority>${route === "/" ? "1.0" : "0.8"}</priority></url>`
  ).join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

  console.log(`Pre-rendered ${ROUTES.length} SEO routes and generated sitemap.xml.`);
}

main();
