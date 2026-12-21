import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, CheckCircle2, Download, ExternalLink } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_CASE_STUDIES } from "../data/fallbackData";
import { getCaseStudyBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { CaseStudy } from "../types";

export function CaseStudyDetailPage() {
  const { caseStudySlug = "" } = useParams();
  const [cs, setCs] = useState<CaseStudy | undefined>(() =>
    FALLBACK_CASE_STUDIES.find((c) => c.slug === caseStudySlug)
  );

  useEffect(() => {
    getCaseStudyBySlug(caseStudySlug).then((data) => {
      if (data) setCs(data);
    });
  }, [caseStudySlug]);

  if (!cs) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Case Study Not Found</h1>
        <Link to="/case-studies" className="mt-4 inline-block text-[#B8860B]">All Case Studies</Link>
      </div>
    );
  }

  const path = `/case-studies/${cs.slug}`;

  return (
    <>
      <SeoHead
        title={cs.meta_title || `${cs.client_name} Case Study | MAK Consultancy Services`}
        description={cs.meta_description || cs.client_overview}
        path={path}
        keywords={[
          cs.client_name,
          `${cs.client_name} case study`,
          cs.industry_name,
          cs.division_name,
          ...cs.technologies.map((t) => t.name),
        ]}
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Case Studies", path: "/case-studies" },
          { name: cs.client_name, path },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Case Studies", to: "/case-studies" }, { label: cs.client_name }]} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
              {cs.industry_name} &middot; {cs.launch_date}
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
              {cs.title}
            </h1>
          </div>
        </div>

        <div className="no-print mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-2.5 text-sm font-semibold hover:border-[#D4A017]"
          >
            <Download className="h-4 w-4 text-[#D4A017]" /> Download / Print PDF
          </button>
          <Link
            to="/contact#enquiry"
            className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-5 py-2.5 text-sm font-bold text-[#111827]"
          >
            Start a Similar Project <ArrowRight className="h-4 w-4" />
          </Link>
          {cs.client_website && (
            <a
              href={cs.client_website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-[#B8860B]"
            >
              Visit Official Website <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>

        <div className="mt-10 space-y-8">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
            <h2 className="font-display text-xl font-bold mb-2">1. Client Overview</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{cs.client_overview}</p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
            <h2 className="font-display text-xl font-bold mb-2">2. Challenge</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{cs.challenge}</p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
            <h2 className="font-display text-xl font-bold mb-2">3. Solution Delivered</h2>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{cs.solution}</p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
              <h2 className="font-display text-xl font-bold mb-4">4. Services Provided</h2>
              <ul className="space-y-2.5 text-sm">
                {cs.services_provided.map((sp) => (
                  <li key={sp} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                    <span>{sp}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
              <h2 className="font-display text-xl font-bold mb-4">5. Technologies Used</h2>
              <div className="flex flex-wrap gap-2">
                {cs.technologies.map((t) => (
                  <span key={t.slug} className="rounded-lg bg-gold-subtle px-3 py-1.5 text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                    {t.name}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7">
            <h2 className="font-display text-xl font-bold mb-4">6. Results &amp; Outcomes</h2>
            <ul className="space-y-2.5 text-sm">
              {cs.results.map((r) => (
                <li key={r} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>

          {cs.testimonial_quote && (
            <section className="rounded-2xl bg-[#111827] text-white p-8">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#F5C542] mb-3">Client Testimonial</h2>
              <blockquote className="font-display text-lg font-medium">&ldquo;{cs.testimonial_quote}&rdquo;</blockquote>
              <p className="mt-3 text-xs text-slate-400">&mdash; {cs.testimonial_author}</p>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
