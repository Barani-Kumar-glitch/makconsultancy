import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, MessageCircle, ArrowRight } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { buildWhatsAppHref } from "../components/layout/FloatingWhatsApp";
import { FALLBACK_SERVICES } from "../data/fallbackData";
import { getServiceBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from "../lib/seo";
import type { Service } from "../types";

export function ServiceDetailPage() {
  const { divisionSlug = "", serviceSlug = "" } = useParams();
  const [service, setService] = useState<Service | undefined>(() =>
    FALLBACK_SERVICES.find((s) => s.slug === serviceSlug)
  );

  useEffect(() => {
    getServiceBySlug(serviceSlug).then((s) => {
      if (s) setService(s);
    });
  }, [serviceSlug]);

  if (!service) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Service Not Found</h1>
        <Link to="/services" className="mt-4 inline-block text-[#B8860B] font-semibold">Explore All Services</Link>
      </div>
    );
  }

  const path = `/services/${service.division_slug || divisionSlug}/${service.slug}`;
  const faqSchema = buildFaqJsonLd(service.faqs || []);
  const schemas = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Services", path: "/services" },
      { name: service.division_name, path: `/services/${service.division_slug}` },
      { name: service.name, path },
    ]),
    buildServiceJsonLd(service.name, service.short_description, path),
    ...(faqSchema ? [faqSchema] : []),
  ];

  return (
    <>
      <SeoHead
        title={service.meta_title || `${service.name} | MAK Consultancy Services`}
        description={service.meta_description || service.short_description}
        path={path}
        keywords={[
          service.name,
          service.division_name,
          `${service.name} Chennai`,
          `${service.name} India`,
          ...(service.technologies?.map((t) => t.name) || []),
        ]}
        jsonLd={schemas}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs
          items={[
            { label: "Services", to: "/services" },
            { label: service.division_name, to: `/services/${service.division_slug}` },
            { label: service.name },
          ]}
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                {service.division_name}
              </span>
              <h1 className="mt-2 font-display text-4xl font-extrabold text-[#111827] dark:text-white">
                {service.name}
              </h1>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{service.short_description}</p>
            </div>

            <section>
              <h2 className="font-display text-2xl font-bold mb-3">Overview</h2>
              <div
                className="prose prose-slate dark:prose-invert max-w-none text-slate-700 dark:text-slate-300"
                dangerouslySetInnerHTML={{ __html: service.overview }}
              />
            </section>

            <section className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h2 className="font-display text-lg font-bold mb-4">Key Features</h2>
                <ul className="space-y-2.5 text-sm">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h2 className="font-display text-lg font-bold mb-4">Business Benefits</h2>
                <ul className="space-y-2.5 text-sm">
                  {service.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            <section>
              <h2 className="font-display text-xl font-bold mb-4">Delivery Process</h2>
              <div className="flex flex-wrap gap-2">
                {service.delivery_process.map((step, i) => (
                  <span
                    key={step}
                    className="rounded-xl border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-bold"
                  >
                    {i + 1}. {step}
                  </span>
                ))}
              </div>
            </section>

            {service.technologies?.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold mb-4">Technologies Used</h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span key={tech.slug} className="rounded-lg bg-gold-subtle px-3 py-1.5 text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                      {tech.name}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {service.faqs?.length > 0 && (
              <section>
                <h2 className="font-display text-xl font-bold mb-4">FAQs</h2>
                <div className="space-y-3">
                  {service.faqs.map((faq) => (
                    <div key={faq.question} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5">
                      <h3 className="font-semibold">{faq.question}</h3>
                      <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar CTA */}
          <aside className="space-y-6">
            <div className="rounded-2xl bg-[#111827] text-white p-7 sticky top-24">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F5C542]">Engagement &amp; Pricing</span>
              <p className="mt-2 font-display text-lg font-bold">{service.pricing_model}</p>
              <p className="mt-3 text-sm text-slate-300">
                Discuss scope, timeline, and custom pricing with our solution architects.
              </p>
              <div className="mt-6 space-y-3">
                <Link
                  to="/contact#quote"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-metallic px-5 py-3 text-sm font-bold text-[#111827]"
                >
                  Request a Custom Quote <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact#consultation"
                  className="flex w-full items-center justify-center rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold hover:border-[#F5C542]"
                >
                  Book a Consultation
                </Link>
                <a
                  href={buildWhatsAppHref(`Hello MAK Consultancy, I am interested in ${service.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
