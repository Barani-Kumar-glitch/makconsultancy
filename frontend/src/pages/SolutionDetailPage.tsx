import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_SOLUTIONS } from "../data/fallbackData";
import { getSolutionBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Solution } from "../types";

export function SolutionDetailPage() {
  const { solutionSlug = "" } = useParams();
  const [solution, setSolution] = useState<Solution | undefined>(() =>
    FALLBACK_SOLUTIONS.find((s) => s.slug === solutionSlug)
  );

  useEffect(() => {
    getSolutionBySlug(solutionSlug).then((s) => {
      if (s) setSolution(s);
    });
  }, [solutionSlug]);

  if (!solution) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Solution Not Found</h1>
        <Link to="/solutions" className="mt-4 inline-block text-[#B8860B]">All Solutions</Link>
      </div>
    );
  }

  const path = `/solutions/${solution.slug}`;

  return (
    <>
      <SeoHead
        title={solution.meta_title || `${solution.name} | MAK Consultancy Services`}
        description={solution.meta_description || solution.summary}
        path={path}
        keywords={[solution.name, ...solution.related_services.map((s) => s.name), "IT solutions Chennai"]}
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
          { name: solution.name, path },
        ])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Solutions", to: "/solutions" }, { label: solution.name }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">{solution.name}</h1>
        <p className="mt-3 text-lg text-[#B8860B] dark:text-[#F5C542] font-medium">{solution.problem_statement}</p>
        <p className="mt-4 max-w-3xl text-slate-600 dark:text-slate-300">{solution.summary}</p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-display text-xl font-bold mb-4">Implementation Approach</h2>
            <ol className="space-y-2.5 text-sm">
              {solution.approach_steps.map((s, i) => (
                <li key={s} className="font-medium">{i + 1}. {s}</li>
              ))}
            </ol>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-display text-xl font-bold mb-4">Expected Outcomes</h2>
            <ul className="space-y-2.5 text-sm">
              {solution.benefits.map((b) => (
                <li key={b} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017]" /> {b}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold">Related Services &amp; Products</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solution.related_services.map((svc) => (
            <Link key={svc.slug} to={`/services/${svc.division_slug}/${svc.slug}`} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-[#D4A017]">
              <span className="text-[11px] font-bold uppercase text-[#B8860B]">Service</span>
              <h3 className="font-display font-bold mt-1">{svc.name}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{svc.short_description}</p>
            </Link>
          ))}
          {solution.related_products.map((prod) => (
            <Link key={prod.slug} to={`/products/${prod.slug}`} className="rounded-xl border border-[#D4A017]/50 bg-gold-subtle p-5">
              <span className="text-[11px] font-bold uppercase text-[#B8860B]">Product</span>
              <h3 className="font-display font-bold mt-1">{prod.name}</h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1">{prod.tagline}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <Link to="/contact#consultation" className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3.5 text-sm font-bold text-[#111827]">
            Discuss This Solution <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
