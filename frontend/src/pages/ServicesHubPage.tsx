import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_DIVISIONS } from "../data/fallbackData";
import { getDivisions } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Division } from "../types";

export function ServicesHubPage() {
  const [divisions, setDivisions] = useState<Division[]>(FALLBACK_DIVISIONS);

  useEffect(() => {
    getDivisions().then(setDivisions);
  }, []);

  return (
    <>
      <SeoHead
        title="Software, AI & Cloud Services Chennai | MAK Consultancy"
        description="Explore 25 IT services across Software Development, AI Automation, SaaS Engineering, Cloud DevOps & IT Consulting in Chennai. Request a custom quote."
        path="/services"
        keywords={[
          "IT services Chennai",
          "custom web application development",
          "mobile app development Tamil Nadu",
          "AI chatbots and RPA automation",
          "multi-tenant SaaS development",
          "AWS cloud migration and DevOps",
          "IT architecture audit",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Services" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Software, AI &amp; Cloud Services in Chennai
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Every division operates with specialized architects, modern tech stacks, and dedicated landing pages for each service capability.
        </p>

        <div className="mt-12 space-y-10">
          {divisions.map((div, idx) => (
            <section
              key={div.slug}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                    Division 0{idx + 1}
                  </span>
                  <h2 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#111827] dark:text-white">
                    {div.name}
                  </h2>
                  <p className="mt-2 text-slate-600 dark:text-slate-400">{div.short_description}</p>
                </div>
                <Link
                  to={`/services/${div.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gold-metallic px-5 py-2.5 text-xs font-bold text-[#111827]"
                >
                  Division Overview <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {div.services.map((svc) => (
                  <Link
                    key={svc.slug}
                    to={`/services/${div.slug}/${svc.slug}`}
                    className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 hover:border-[#D4A017] transition-all group"
                  >
                    <h3 className="font-display font-bold text-sm text-[#111827] dark:text-white group-hover:text-[#B8860B] flex items-center justify-between">
                      {svc.name}
                      <ArrowRight className="h-3.5 w-3.5 opacity-60 group-hover:translate-x-0.5 transition-transform" />
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{svc.short_description}</p>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
