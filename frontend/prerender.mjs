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
const SITE_URL = (process.env.ORIGIN_SITE_URL || "https://makconsultancyservices.com").replace(/\/$/, "");
const LAST_MOD = new Date().toISOString().slice(0, 10);

const ROUTES = [
  "/",
  "/about",
  "/services",
  "/services/software-development",
  "/services/software-development/web-applications",
  "/services/software-development/mobile-apps",
  "/services/software-development/enterprise-software",
  "/services/software-development/api-development",
  "/services/software-development/ui-ux-design",
  "/services/software-development/qa-testing",
  "/services/ai-automation",
  "/services/ai-automation/ai-chatbots",
  "/services/ai-automation/workflow-automation",
  "/services/ai-automation/machine-learning",
  "/services/ai-automation/computer-vision",
  "/services/ai-automation/nlp-solutions",
  "/services/ai-automation/rpa",
  "/services/saas-products",
  "/services/saas-products/proprietary-saas",
  "/services/saas-products/mvp-development",
  "/services/saas-products/white-label-solutions",
  "/services/saas-products/subscription-platforms",
  "/services/cloud-managed-it",
  "/services/cloud-managed-it/cloud-migration",
  "/services/cloud-managed-it/devops-cicd",
  "/services/cloud-managed-it/managed-it-support",
  "/services/cloud-managed-it/cybersecurity-monitoring",
  "/services/cloud-managed-it/backup-disaster-recovery",
  "/services/it-consulting",
  "/services/it-consulting/technology-audits",
  "/services/it-consulting/digital-strategy",
  "/services/it-consulting/erp-crm-implementation",
  "/services/it-consulting/process-optimization",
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
  "/industries/healthcare",
  "/industries/retail-ecommerce",
  "/industries/education",
  "/industries/manufacturing",
  "/industries/real-estate",
  "/industries/logistics",
  "/technologies",
  "/portfolio",
  "/portfolio/mslotus-resorts-digital-platform",
  "/portfolio/pepper-cloude-restaurant-platform",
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
  "/careers/full-stack-developer-django-react",
  "/careers/ui-ux-designer",
  "/careers/ai-ml-engineer",
  "/careers/cloud-devops-engineer",
  "/careers/business-development-executive",
  "/careers/qa-engineer",
  "/careers/open-application",
  "/partnerships",
  "/contact",
];

async function main() {
  const template = fs.readFileSync(path.join(distDir, "index.html"), "utf-8");
  const { render } = await import(ssrEntry);

  for (const route of ROUTES) {
    const { html, head } = render(route);
    let outHtml = template;
    if (head && head.trim()) {
      outHtml = outHtml.replace(/<!--fallback-head-start-->[\s\S]*?<!--fallback-head-end-->\s*/g, "");
    }
    outHtml = outHtml
      .replace("<!--app-head-->", head)
      .replace("<!--app-html-->", html);

    const filePath =
      route === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.slice(1), "index.html");
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
    fs.writeFileSync(filePath, outHtml, "utf-8");
  }

  const sitemapUrls = ROUTES.map((route) => {
    const priority = route === "/" ? "1.0" : route.split("/").length === 2 ? "0.85" : "0.75";
    return `  <url><loc>${SITE_URL}${route === "/" ? "" : route}</loc><lastmod>${LAST_MOD}</lastmod><priority>${priority}</priority></url>`;
  }).join("\n");
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf-8");
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

  console.log(`Pre-rendered ${ROUTES.length} SEO routes and generated sitemap.xml.`);
}

main();
