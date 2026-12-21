import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_DIVISIONS, FALLBACK_PRODUCTS } from "../data/fallbackData";
import { getProducts } from "../lib/api";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "../lib/seo";
import type { Product } from "../types";

const PRODUCT_FAQS = [
  {
    question: "Which MAK software product is best for multi-branch operations vs hospitality?",
    answer:
      "MAK PulseOps ERP is engineered for multi-branch billing, GST invoicing, and inventory control across enterprises, while MAK StayFlow Hospitality Suite is tailored for resorts and boutique hotels seeking commission-free direct bookings.",
  },
  {
    question: "Can MAK AssistAI connect to WhatsApp Business and our existing CRM?",
    answer:
      "Yes. MAK AssistAI Omnichannel unifies WhatsApp Business and web chat with RAG citation guardrails, CRM webhook sync, and human sales or support desk handoff.",
  },
];

export function ProductsHubPage() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [selectedDiv, setSelectedDiv] = useState<string>("all");

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filtered = selectedDiv === "all" ? products : products.filter((p) => p.division_slug === selectedDiv);
  const productFaqSchema = buildFaqJsonLd(PRODUCT_FAQS);

  return (
    <>
      <SeoHead
        title="SaaS & Proprietary Software Products | MAK Consultancy Services"
        description="Explore proprietary and white-label software products engineered by MAK Consultancy Services: MAK PulseOps ERP, MAK AssistAI Omnichannel, and MAK StayFlow Hospitality Suite."
        path="/products"
        keywords={[
          "MAK PulseOps ERP",
          "MAK AssistAI Omnichannel",
          "MAK StayFlow Hospitality Suite",
          "multi-branch ERP software India",
          "WhatsApp AI chatbot platform",
          "resort direct booking software",
          "white-label SaaS India",
        ]}
        jsonLd={[
          buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }]),
          ...(productFaqSchema ? [productFaqSchema] : []),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Products" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          SaaS &amp; Proprietary Products
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Production-ready platforms and white-label suites managed cleanly from our administrative engine.
        </p>

        {/* Division Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedDiv("all")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              selectedDiv === "all" ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"
            }`}
          >
            All Products
          </button>
          {FALLBACK_DIVISIONS.map((d) => (
            <button
              key={d.slug}
              type="button"
              onClick={() => setSelectedDiv(d.slug)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                selectedDiv === d.slug ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-7">
          {filtered.map((prod) => (
            <div key={prod.slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 flex flex-col justify-between shadow-sm hover:shadow-premium transition-shadow">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]">
                  {prod.division_name}
                </span>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] dark:text-white">{prod.name}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{prod.tagline}</p>
                <ul className="mt-4 space-y-1.5">
                  {prod.key_features.slice(0, 3).map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A017] shrink-0 mt-0.5" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={`/products/${prod.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#B8860B] dark:text-[#F5C542]"
              >
                Explore Product &amp; Pricing <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* Scannable Product Comparison Table (SEO & GEO) */}
        <section className="mt-16">
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white">
            Which MAK Software Product Fits Your Operations?
          </h2>
          <p className="mt-2.5 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Each MAK proprietary platform solves a specific operational bottleneck: PulseOps ERP streamlines multi-branch billing and stock, AssistAI automates WhatsApp and web customer support, and StayFlow drives commission-free hospitality bookings.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-[#F9FAFB] dark:bg-slate-950 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-5 py-3.5">Product</th>
                  <th className="px-5 py-3.5">Practice Division</th>
                  <th className="px-5 py-3.5">Primary Capabilities</th>
                  <th className="px-5 py-3.5">Available Tiers</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {FALLBACK_PRODUCTS.map((p) => (
                  <tr key={p.slug}>
                    <td className="px-5 py-4 font-display font-bold text-[#111827] dark:text-white">
                      <Link to={`/products/${p.slug}`} className="hover:text-[#B8860B]">
                        {p.name}
                      </Link>
                    </td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{p.division_name}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{p.key_features.slice(0, 2).join(" • ")}</td>
                    <td className="px-5 py-4 font-semibold text-[#B8860B] dark:text-[#F5C542]">
                      {p.pricing_tiers.map((t) => t.name).join(" / ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </>
  );
}
