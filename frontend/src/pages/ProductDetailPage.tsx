import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, MonitorPlay, FileText } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { DemoRequestForm } from "../components/forms/LeadForms";
import { FALLBACK_PRODUCTS } from "../data/fallbackData";
import { getProductBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd, buildProductJsonLd } from "../lib/seo";
import type { Product } from "../types";

export function ProductDetailPage() {
  const { productSlug = "" } = useParams();
  const [product, setProduct] = useState<Product | undefined>(() =>
    FALLBACK_PRODUCTS.find((p) => p.slug === productSlug)
  );

  useEffect(() => {
    getProductBySlug(productSlug).then((p) => {
      if (p) setProduct(p);
    });
  }, [productSlug]);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Product Not Found</h1>
        <Link to="/products" className="mt-4 inline-block text-[#B8860B] font-semibold">View All Products</Link>
      </div>
    );
  }

  const path = `/products/${product.slug}`;

  return (
    <>
      <SeoHead
        title={product.meta_title || `${product.name} | MAK Products`}
        description={product.meta_description || product.tagline}
        path={path}
        keywords={[
          product.name,
          product.division_name,
          ...(product.technologies?.map((t) => t.name) || []),
          "SaaS product demo",
          "white-label enterprise software",
        ]}
        jsonLd={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: product.name, path },
          ]),
          buildProductJsonLd(product.name, product.tagline, path),
        ]}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Products", to: "/products" }, { label: product.name }]} />

        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
            {product.division_name}
          </span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
            {product.name}
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{product.tagline}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#request-demo" className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827] shadow-gold">
              <MonitorPlay className="h-4 w-4" /> Request a Demo
            </a>
            <Link to="/contact#quote" className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 px-6 py-3 text-sm font-semibold">
              <FileText className="h-4 w-4" /> Request a Quote
            </Link>
          </div>
        </div>

        {/* Features & Media Placeholder */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-white dark:bg-slate-900">
            <h2 className="font-display text-xl font-bold mb-4">Key Capabilities</h2>
            <ul className="space-y-3 text-sm">
              {product.key_features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {product.technologies?.map((t) => (
                <span key={t.slug} className="rounded-lg bg-gold-subtle px-3 py-1 text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                  {t.name}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900/70 p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                Deployment &amp; Security Readiness
              </span>
              <h2 className="mt-2 font-display text-xl font-bold text-[#111827] dark:text-white">
                Enterprise-Ready Architecture
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Cloud SaaS, dedicated VPC, or customizable white-label deployment options.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Role-based access control, OWASP security hardening, and encrypted backups.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
                  <span>Versioned REST APIs and WhatsApp/CRM webhook integration support.</span>
                </li>
              </ul>
            </div>
            <a
              href="#request-demo"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-[#111827] dark:bg-gold-metallic px-5 py-2.5 text-xs font-bold text-white dark:text-[#111827]"
            >
              <MonitorPlay className="h-4 w-4" /> Book a Live Walkthrough
            </a>
          </div>
        </div>

        {/* Pricing Tiers */}
        {product.pricing_tiers?.length > 0 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold mb-6">Licensing &amp; Pricing Tiers</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {product.pricing_tiers.map((tier) => (
                <div key={tier.name} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
                  <h3 className="font-display text-lg font-bold">{tier.name}</h3>
                  <p className="mt-1 text-xl font-extrabold text-gold-metallic">{tier.price}</p>
                  <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                    {tier.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A017]" /> {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Inline Demo Request */}
        <section id="request-demo" className="mt-16 rounded-3xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900 p-8">
          <h2 className="font-display text-2xl font-bold mb-2">Schedule a Live {product.name} Demo</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
            Book a personalized walkthrough tailored to your team size and workflow.
          </p>
          <DemoRequestForm defaultProduct={product.name} />
        </section>
      </div>
    </>
  );
}
