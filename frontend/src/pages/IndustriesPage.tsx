import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_INDUSTRIES } from "../data/fallbackData";
import { getIndustries } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Industry } from "../types";

export function IndustriesPage() {
  const [industries, setIndustries] = useState<Industry[]>(FALLBACK_INDUSTRIES);

  useEffect(() => {
    getIndustries().then(setIndustries);
  }, []);

  return (
    <>
      <SeoHead
        title="Industries We Serve | MAK Consultancy Services"
        description="Industry-specific IT, software, and AI automation solutions across Hospitality, Food & Beverage, Healthcare, Retail, Education, Manufacturing, Real Estate, and Logistics."
        path="/industries"
        keywords={[
          "hospitality booking software India",
          "restaurant digital platform",
          "healthcare IT solutions",
          "retail ecommerce ERP",
          "edtech LMS platform",
          "manufacturing AI automation",
          "logistics dispatch software",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Industries" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Industries We Empower
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Tailored digital architectures built around your sector&apos;s compliance, customer journey, and operational workflows.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind) => (
            <Link
              key={ind.slug}
              to={`/industries/${ind.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#D4A017] hover:shadow-premium transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#111827] dark:text-white">{ind.name}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{ind.tagline}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#B8860B] dark:text-[#F5C542]">
                View Sector Solutions <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
