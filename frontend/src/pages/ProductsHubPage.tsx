import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_DIVISIONS, FALLBACK_PRODUCTS } from "../data/fallbackData";
import { getProducts } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Product } from "../types";

export function ProductsHubPage() {
  const [products, setProducts] = useState<Product[]>(FALLBACK_PRODUCTS);
  const [selectedDiv, setSelectedDiv] = useState<string>("all");

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const filtered = selectedDiv === "all" ? products : products.filter((p) => p.division_slug === selectedDiv);

  return (
    <>
      <SeoHead
        title="SaaS & Proprietary Software Products | MAK Consultancy Services"
        description="Explore proprietary and white-label software products engineered by MAK Consultancy Services."
        path="/products"
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Products", path: "/products" }])}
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
      </div>
    </>
  );
}
