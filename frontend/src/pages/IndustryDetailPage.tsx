import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, AlertCircle } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_CASE_STUDIES, FALLBACK_INDUSTRIES } from "../data/fallbackData";
import { getCaseStudies, getIndustryBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "../lib/seo";
import type { CaseStudy, Industry } from "../types";

export function IndustryDetailPage() {
  const { industrySlug = "" } = useParams();
  const [industry, setIndustry] = useState<Industry | undefined>(() =>
    FALLBACK_INDUSTRIES.find((i) => i.slug === industrySlug)
  );
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(FALLBACK_CASE_STUDIES);

  useEffect(() => {
    getIndustryBySlug(industrySlug).then((i) => {
      if (i) setIndustry(i);
    });
    getCaseStudies().then(setCaseStudies);
  }, [industrySlug]);

  if (!industry) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Industry Not Found</h1>
        <Link to="/industries" className="mt-4 inline-block text-[#B8860B]">All Industries</Link>
      </div>
    );
  }

  const relatedCases = caseStudies.filter((c) => c.industry_slug === industry.slug);
  const path = `/industries/${industry.slug}`;
  const faqSchema = buildFaqJsonLd(industry.faqs || []);

  return (
    <>
      <SeoHead
        title={industry.meta_title || `${industry.name} IT Solutions | MAK Consultancy`}
        description={industry.meta_description || industry.tagline}
        path={path}
        keywords={[industry.name, `${industry.name} software India`, `${industry.name} automation Chennai`]}
        jsonLd={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Industries", path: "/industries" },
            { name: industry.name, path },
          ]),
          ...(faqSchema ? [faqSchema] : []),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Industries", to: "/industries" }, { label: industry.name }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">{industry.name}</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">{industry.tagline}</p>

        <div className="mt-6 prose dark:prose-invert max-w-3xl" dangerouslySetInnerHTML={{ __html: industry.tailored_messaging }} />

        <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 p-7 max-w-3xl">
          <h2 className="font-display text-xl font-bold mb-4">Key Industry Challenges We Solve</h2>
          <ul className="space-y-2.5 text-sm">
            {industry.challenges.map((ch) => (
              <li key={ch} className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 text-[#D4A017]" /> {ch}
              </li>
            ))}
          </ul>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold">Recommended Services</h2>
        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
          {industry.relevant_services.map((svc) => (
            <Link key={svc.slug} to={`/services/${svc.division_slug}/${svc.slug}`} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 hover:border-[#D4A017]">
              <h3 className="font-display font-bold">{svc.name}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1">{svc.short_description}</p>
            </Link>
          ))}
        </div>

        {relatedCases.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold mb-5">Featured {industry.name} Case Studies</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedCases.map((cs) => (
                <Link key={cs.slug} to={`/case-studies/${cs.slug}`} className="rounded-2xl border border-[#D4A017]/50 bg-gold-subtle p-6">
                  <h3 className="font-display text-xl font-bold">{cs.client_name}</h3>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-2">{cs.title}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#B8860B]">
                    Read {cs.client_name} Case Study <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {industry.faqs && industry.faqs.length > 0 && (
          <section className="mt-14 max-w-3xl">
            <h2 className="font-display text-2xl font-bold mb-5">{industry.name} Technology FAQs</h2>
            <div className="space-y-4">
              {industry.faqs.map((faq) => (
                <article key={faq.question} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 bg-white dark:bg-slate-900">
                  <h3 className="font-semibold text-[#111827] dark:text-white">{faq.question}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{faq.answer}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
