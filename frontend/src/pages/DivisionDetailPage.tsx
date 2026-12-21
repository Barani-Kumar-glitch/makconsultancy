import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { buildWhatsAppHref } from "../components/layout/FloatingWhatsApp";
import { FALLBACK_DIVISIONS } from "../data/fallbackData";
import { getDivisionBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "../lib/seo";
import type { Division } from "../types";

export function DivisionDetailPage() {
  const { divisionSlug = "" } = useParams();
  const [division, setDivision] = useState<Division | undefined>(() =>
    FALLBACK_DIVISIONS.find((d) => d.slug === divisionSlug)
  );

  useEffect(() => {
    getDivisionBySlug(divisionSlug).then((d) => {
      if (d) setDivision(d);
    });
  }, [divisionSlug]);

  if (!division) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Division Not Found</h1>
        <Link to="/services" className="mt-4 inline-block text-[#B8860B] font-semibold">Back to Services</Link>
      </div>
    );
  }

  const path = `/services/${division.slug}`;
  const schemas = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: division.name, path },
    ]),
    buildServiceJsonLd(division.name, division.short_description, path),
    ...(buildFaqJsonLd(division.faqs || []) ? [buildFaqJsonLd(division.faqs)!] : []),
  ];

  return (
    <>
      <SeoHead
        title={division.meta_title || `${division.name} | MAK Consultancy Services`}
        description={division.meta_description || division.short_description}
        path={path}
        keywords={[division.name, ...division.services.map((s) => s.name), `${division.name} Chennai`]}
        jsonLd={schemas}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Services", to: "/services" }, { label: division.name }]} />
        <div className="max-w-3xl">
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
            {division.name}
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{division.short_description}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact#quote" className="rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827]">
              Request a Proposal
            </Link>
            <a
              href={buildWhatsAppHref(`Hello MAK Consultancy, I'd like to discuss ${division.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-5 py-3 text-sm font-semibold"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" /> Chat on WhatsApp
            </a>
          </div>
        </div>

        <h2 className="mt-14 font-display text-2xl font-bold text-[#111827] dark:text-white">
          Services in {division.name}
        </h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {division.services.map((svc) => (
            <Link
              key={svc.slug}
              to={`/services/${division.slug}/${svc.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#D4A017] transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-[#111827] dark:text-white">{svc.name}</h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{svc.short_description}</p>
              </div>
              <span className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-[#B8860B] dark:text-[#F5C542]">
                View Service Details <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>

        {division.faqs?.length > 0 && (
          <section className="mt-16 max-w-3xl">
            <h2 className="font-display text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {division.faqs.map((faq) => (
                <div key={faq.question} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                  <h3 className="font-semibold text-[#111827] dark:text-white">{faq.question}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}
