import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_SOLUTIONS } from "../data/fallbackData";
import { getSolutions } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Solution } from "../types";

export function SolutionsPage() {
  const [solutions, setSolutions] = useState<Solution[]>(FALLBACK_SOLUTIONS);

  useEffect(() => {
    getSolutions().then(setSolutions);
  }, []);

  return (
    <>
      <SeoHead
        title="Enterprise AI, Cloud & SaaS Solutions | MAK Consultancy"
        description="Outcome-driven IT solutions in Chennai to automate workflows with AI, scale cloud platforms, harden Zero-Trust security & launch MVPs rapidly."
        path="/solutions"
        keywords={[
          "automate business operations AI",
          "scale SaaS platform architecture",
          "Zero-Trust cybersecurity hardening",
          "launch digital product MVP",
          "digital transformation Tamil Nadu",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Solutions" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Solutions by Business Challenge
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Start with the outcome you need—we combine the right services, AI capabilities, and products to deliver it.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900/60 p-6 sm:p-8">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#111827] dark:text-white">
            How Does MAK Consultancy Services Solve Enterprise Technology Bottlenecks?
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            Every MAK solution follows a structured four-step engineering path—diagnostic assessment, target architecture blueprinting, phased implementation, and failover or ROI validation—so teams eliminate manual workflows and scale reliably.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {solutions.map((sol) => (
            <Link
              key={sol.slug}
              to={`/solutions/${sol.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 hover:border-[#D4A017] hover:shadow-premium transition-all flex flex-col justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-bold text-[#111827] dark:text-white">{sol.name}</h2>
                <p className="mt-2 text-sm font-medium text-[#B8860B] dark:text-[#F5C542]">{sol.problem_statement}</p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{sol.summary}</p>
              </div>
              <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111827] dark:text-white">
                Explore Solution Blueprint <ArrowRight className="h-4 w-4 text-[#D4A017]" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
