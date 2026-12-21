import { useState } from "react";
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, UserCheck } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { buildWhatsAppHref } from "../components/layout/FloatingWhatsApp";
import {
  ConsultationForm,
  DemoRequestForm,
  EnquiryForm,
  QuoteRequestForm,
} from "../components/forms/LeadForms";
import { DEFAULT_SITE_SETTINGS } from "../data/fallbackData";
import { trackWhatsAppClick } from "../lib/analytics";
import { buildBreadcrumbJsonLd, buildLocalBusinessJsonLd } from "../lib/seo";

type TabKey = "enquiry" | "quote" | "demo" | "consultation";

export function ContactPage() {
  const initialHash = typeof window !== "undefined" ? window.location.hash.replace("#", "") : "";
  const validTabs: TabKey[] = ["enquiry", "quote", "demo", "consultation"];
  const [tab, setTab] = useState<TabKey>(
    validTabs.includes(initialHash as TabKey) ? (initialHash as TabKey) : "enquiry"
  );

  return (
    <>
      <SeoHead
        title="Contact Us & Book a Consultation | MAK Consultancy Services"
        description="Contact ArunKumar Manimaran (+91 9176371996) at MAK Consultancy Services. Submit project enquiries, quotation requests, product demos, or book a 30/60-minute consultation."
        path="/contact"
        keywords={[
          "contact MAK Consultancy Services",
          "book IT consultation Chennai",
          "software development quote India",
          "makconsultancyservice@gmail.com",
          "Buildiyo Chennai IT office",
          "ArunKumar Manimaran contact",
        ]}
        jsonLd={[
          buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact Us", path: "/contact" }]),
          buildLocalBusinessJsonLd(),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <Breadcrumbs items={[{ label: "Contact Us" }]} />
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111827] dark:text-white">
          Let&apos;s Discuss Your Technology Roadmap
        </h1>
        <p className="mt-4 max-w-3xl text-base sm:text-lg text-slate-600 dark:text-slate-300">
          Choose the channel that fits your need: general project enquiry, custom quotation, live product demo, or a 30/60-minute consultation.
        </p>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Primary Contact Card */}
          <aside className="md:col-span-5 lg:col-span-4 space-y-6">
            <div className="rounded-3xl bg-[#111827] text-white p-7 shadow-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F5C542]">
                <UserCheck className="h-4 w-4" /> Primary Contact
              </span>
              <h2 className="mt-3 font-display text-2xl font-extrabold">ArunKumar Manimaran</h2>
              <p className="text-xs font-semibold text-[#F5C542]">B.Tech., MS (USA) &middot; Founder &amp; Managing Director</p>

              <div className="mt-6 space-y-4 text-sm">
                <a href="tel:+919176371996" className="flex items-center gap-3 hover:text-[#F5C542]">
                  <Phone className="h-4 w-4 text-[#F5C542]" /> +91 9176371996
                </a>
                <a href={`mailto:${DEFAULT_SITE_SETTINGS.email}`} className="flex items-center gap-3 hover:text-[#F5C542] break-all">
                  <Mail className="h-4 w-4 text-[#F5C542]" /> {DEFAULT_SITE_SETTINGS.email}
                </a>
                <a
                  href={buildWhatsAppHref("Hello ArunKumar, I would like to discuss a software/IT consultation with MAK Consultancy Services.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick("contact_card")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp Direct (+91 9176371996)
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 bg-white dark:bg-slate-900">
              <h3 className="font-display font-bold flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#D4A017]" /> Office Location
              </h3>
              <a
                href={DEFAULT_SITE_SETTINGS.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-[#B8860B] dark:hover:text-[#F5C542] transition-colors"
              >
                <span>{DEFAULT_SITE_SETTINGS.office_address}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
              <iframe
                title="MAK Consultancy Services Office Location"
                src={DEFAULT_SITE_SETTINGS.google_maps_embed_url}
                className="mt-4 h-48 w-full rounded-xl border border-slate-200 dark:border-slate-700"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </aside>

          {/* Interactive Forms Panel */}
          <div className="md:col-span-7 lg:col-span-8 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-8 shadow-sm">
            <div className="flex flex-wrap gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 pb-4">
              {[
                { key: "enquiry", label: "General Enquiry" },
                { key: "quote", label: "Request a Quote" },
                { key: "demo", label: "Product Demo" },
                { key: "consultation", label: "Book Consultation (30/60m)" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key as TabKey)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                    tab === item.key
                      ? "bg-gold-metallic text-[#111827]"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab === "enquiry" && (
              <section id="enquiry">
                <h2 className="font-display text-2xl font-bold mb-4">General Project Enquiry</h2>
                <EnquiryForm />
              </section>
            )}
            {tab === "quote" && (
              <section id="quote">
                <h2 className="font-display text-2xl font-bold mb-4">Quotation Request</h2>
                <QuoteRequestForm />
              </section>
            )}
            {tab === "demo" && (
              <section id="demo">
                <h2 className="font-display text-2xl font-bold mb-4">Request a Product Demo</h2>
                <DemoRequestForm />
              </section>
            )}
            {tab === "consultation" && (
              <section id="consultation">
                <h2 className="font-display text-2xl font-bold mb-2">Book a 30 or 60-Minute Consultation</h2>
                <p className="text-xs text-slate-500 mb-4">
                  Select a slot below or schedule via{" "}
                  <a
                    href={import.meta.env.ORIGIN_CALENDLY_URL || "https://calendly.com/mak-consultancy"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-[#B8860B]"
                  >
                    Calendly / Google Calendar
                  </a>
                  .
                </p>
                <ConsultationForm />
              </section>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
