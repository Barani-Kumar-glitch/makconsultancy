import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_CASE_STUDIES } from "../data/fallbackData";
import { getCaseStudies } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { CaseStudy } from "../types";

export function CaseStudiesPage() {
  const [cases, setCases] = useState<CaseStudy[]>(FALLBACK_CASE_STUDIES);

  useEffect(() => {
    getCaseStudies().then(setCases);
  }, []);

  return (
    <>
      <SeoHead
        title="Software & Resort Booking Case Studies | MAK Consultancy"
        description="Read verified delivery case studies from MAK Consultancy Services including MSlotus Resorts & Inn direct booking platform and Pepper Cloude Restaurant."
        path="/case-studies"
        keywords={[
          "MAK Consultancy Services case studies",
          "MSlotus Resorts and Inn case study",
          "Pepper Cloude Restaurant case study",
          "mslotusresorts.com developer",
          "hospitality website case study Tamil Nadu",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Case Studies", path: "/case-studies" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Case Studies" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Client Case Studies
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Verified delivery breakdowns detailing challenges, engineering solutions, services delivered, and measurable outcomes.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
          {cases.map((cs) => (
            <div key={cs.slug} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]">
                  <span>{cs.industry_name}</span>
                  <span>{cs.launch_date}</span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-bold text-[#111827] dark:text-white">{cs.client_name}</h2>
                <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">{cs.title}</p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{cs.client_overview}</p>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-slate-100 dark:border-slate-800">
                <Link to={`/case-studies/${cs.slug}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#B8860B] dark:text-[#F5C542]">
                  Read Full Case Study <ArrowRight className="h-4 w-4" />
                </Link>
                {cs.client_website && (
                  <a href={cs.client_website} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#111827]">
                    Official Site <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
