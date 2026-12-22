import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Handshake, Send } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_PARTNERS } from "../data/fallbackData";
import { PARTNER_ALLIANCE_KEYWORDS } from "../data/seoKeywords";
import { getPartners, submitJsonLead } from "../lib/api";
import { trackFormSubmission } from "../lib/analytics";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Partner } from "../types";

const MODELS = [
  {
    type: "Technology Partners",
    benefits: ["Co-engineered integrations & cloud reference architectures", "Joint solution validation and white-label deployments", "Priority technical enablement"],
  },
  {
    type: "Reseller / Referral Partners",
    benefits: ["Attractive recurring commission & referral incentives", "Co-branded sales collateral and pre-sales engineering support", "Transparent deal registration"],
  },
  {
    type: "Client Alliance Partners",
    benefits: ["Dedicated delivery capacity for agencies & consultancies", "NDA-protected white-label engineering squads", "Predictable SLA governance"],
  },
  {
    type: "Academic Partners",
    benefits: ["Industry-aligned software, cloud & AI workshops", "Structured student internships & capstone mentorship", "Applied R&D collaboration"],
  },
];

export function PartnershipsPage() {
  const [partners, setPartners] = useState<Partner[]>(FALLBACK_PARTNERS);
  const [sent, setSent] = useState(false);
  const [links, setLinks] = useState<{ mailtoHref: string; whatsappHref: string } | null>(null);

  useEffect(() => {
    getPartners().then(setPartners);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, unknown>;
    const res = await submitJsonLead("/partner-enquiries/", data);
    trackFormSubmission("partner_enquiry", String(data.partner_type || ""));
    setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref });
    setSent(true);
  };

  return (
    <>
      <SeoHead
        title="IT & White-Label SaaS Partnerships | MAK Consultancy"
        description="Partner with MAK Consultancy Services across Technology, B2B Reseller/Referral, NDA White-Label Client Alliance & Academic programs in Tamil Nadu."
        path="/partnerships"
        keywords={PARTNER_ALLIANCE_KEYWORDS}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Partnerships", path: "/partnerships" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Partnerships" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Strategic Partnership Programs
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Collaborate with MAK Consultancy Services to scale technology delivery, co-sell SaaS solutions, and empower academic ecosystems.
        </p>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MODELS.map((m) => (
            <div key={m.type} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7">
              <Handshake className="h-7 w-7 text-[#D4A017]" />
              <h2 className="mt-3 font-display text-xl font-bold">{m.type}</h2>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
                {m.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" /> {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Partner Ecosystem Logos */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-bold mb-6">Ecosystem &amp; Alliance Network</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {partners.map((p) => (
              <div key={p.id} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-[#F9FAFB] dark:bg-slate-900">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8860B]">{p.partner_type_display}</span>
                <h3 className="mt-1 font-display font-bold">{p.name}</h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Partner Enquiry Form */}
        <section className="mt-16 rounded-3xl bg-[#111827] text-white p-8 sm:p-10">
          <h2 className="font-display text-2xl font-bold mb-2">Become a MAK Partner</h2>
          <p className="text-sm text-slate-300 mb-6">Submit your organization details and preferred partnership track.</p>
          {sent ? (
            <div className="space-y-3">
              <p className="text-emerald-400 font-semibold">Partner enquiry prepared! Send directly to our leadership team:</p>
              {links && (
                <div className="flex flex-wrap gap-3">
                  <a href={links.mailtoHref} className="rounded-xl bg-gold-metallic px-4 py-2 text-xs font-bold text-[#111827]">
                    Open in Email
                  </a>
                  <a href={links.whatsappHref} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white">
                    Send via WhatsApp
                  </a>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <input name="full_name" required placeholder="Contact Name *" className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <input name="company" required placeholder="Organization / Institution *" className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <input name="email" type="email" required placeholder="Email *" className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <input name="phone" placeholder="Phone / WhatsApp" className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <select name="partner_type" required className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm">
                <option value="Technology Partner">Technology Partner</option>
                <option value="Reseller / Referral Partner">Reseller / Referral Partner</option>
                <option value="Client Alliance Partner">Client Alliance Partner</option>
                <option value="Academic Partner">Academic Partner</option>
              </select>
              <input name="website" placeholder="Organization Website URL" className="rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <textarea name="message" required rows={3} placeholder="Tell us how we can collaborate *" className="sm:col-span-2 rounded-xl bg-slate-900 border border-slate-700 px-4 py-2.5 text-sm" />
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827]">
                  <Send className="h-4 w-4" /> Submit Partner Enquiry
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </>
  );
}
