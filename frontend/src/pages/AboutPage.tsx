import { Link } from "react-router-dom";
import { Mail, Phone, Award, Target, Eye, Shield, CheckCircle2 } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { buildBreadcrumbJsonLd, buildOrganizationJsonLd } from "../lib/seo";
import { DEFAULT_SITE_SETTINGS, FALLBACK_DIVISIONS } from "../data/fallbackData";

const MILESTONES = [
  { date: "Foundation", title: "MAK Consultancy Services Established", desc: "Founded by ArunKumar Manimaran (B.Tech., MS (USA)) with a vision to build an end-to-end corporate technology partner." },
  { date: "July 2026", title: "Software Services Division Launched", desc: "Officially launched custom web, mobile, and enterprise software engineering practice with hospitality & F&B client deliveries." },
  { date: "Q3–Q4 2026", title: "AI, SaaS & Cloud Practice Expansion", desc: "Expanded across 5 integrated business divisions covering AI Automation, Proprietary SaaS, Cloud/DevOps, and IT Consulting." },
];

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About MAK Consultancy Services | ArunKumar Manimaran"
        description="Learn how MAK Consultancy Services in Chennai, led by ArunKumar Manimaran (B.Tech., MS USA), builds custom software, AI automation & SaaS platforms."
        path="/about"
        keywords={[
          "about MAK Consultancy Services",
          "ArunKumar Manimaran",
          "ArunKumar Manimaran B.Tech MS USA",
          "IT startup Chennai",
          "enterprise software partner Tamil Nadu",
        ]}
        jsonLd={[
          buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }]),
          buildOrganizationJsonLd(),
        ]}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "About Us" }]} />

        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">About MAK Consultancy Services</span>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
            An End-to-End Technology Solutions Partner
          </h1>
          <p className="mt-5 text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            MAK Consultancy Services is positioned as a full-spectrum IT startup delivering enterprise
            software engineering, AI business automation, proprietary SaaS products, managed cloud
            operations, and strategic digital transformation consulting.
          </p>
        </div>

        {/* Mission, Vision, Values */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-white dark:bg-slate-900">
            <Target className="h-7 w-7 text-[#D4A017]" />
            <h2 className="mt-4 font-display text-xl font-bold">Our Mission</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              To empower growing enterprises and startups with secure, scalable software, intelligent
              automation, and resilient cloud infrastructure that generate measurable ROI.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-white dark:bg-slate-900">
            <Eye className="h-7 w-7 text-[#D4A017]" />
            <h2 className="mt-4 font-display text-xl font-bold">Our Vision</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              To be recognized as a premier, trusted technology consultancy and SaaS product studio
              driving digital excellence across global industries.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-7 bg-white dark:bg-slate-900">
            <Shield className="h-7 w-7 text-[#D4A017]" />
            <h2 className="mt-4 font-display text-xl font-bold">Core Values</h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Engineering integrity, security-by-design, transparent execution, and long-term client
              stewardship.
            </p>
          </div>
        </div>

        {/* Leadership */}
        <section className="mt-16 rounded-3xl bg-[#111827] text-white p-8 sm:p-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5C542]">Leadership</span>
          <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <h2 className="font-display text-3xl font-extrabold">ArunKumar Manimaran</h2>
              <p className="mt-1 text-sm font-semibold text-[#F5C542]">
                B.Tech., MS (USA) &middot; Founder &amp; Managing Director
              </p>
              <p className="mt-4 text-slate-300 leading-relaxed">
                Leading MAK Consultancy Services across technical strategy, client delivery governance,
                and product innovation—bridging global engineering standards with practical business execution.
              </p>
              <div className="mt-6 flex flex-wrap gap-6 text-sm">
                <a href="tel:+919176371996" className="inline-flex items-center gap-2 hover:text-[#F5C542]">
                  <Phone className="h-4 w-4 text-[#F5C542]" /> +91 9176371996
                </a>
                <a href={`mailto:${DEFAULT_SITE_SETTINGS.email}`} className="inline-flex items-center gap-2 hover:text-[#F5C542]">
                  <Mail className="h-4 w-4 text-[#F5C542]" /> {DEFAULT_SITE_SETTINGS.email}
                </a>
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700 bg-slate-900/80 p-6">
              <Award className="h-8 w-8 text-[#F5C542]" />
              <p className="mt-3 text-sm font-semibold">Executive Accountability</p>
              <p className="mt-1 text-xs text-slate-400">
                Direct founder oversight on architecture reviews, enterprise SLAs, and strategic client engagements.
              </p>
            </div>
          </div>
        </section>

        {/* Practice Divisions & Delivery Governance */}
        <section className="mt-12 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900/60 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-bold text-[#111827] dark:text-white">
            What Does MAK Consultancy Services Deliver Across Its 5 Practice Divisions?
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            MAK Consultancy Services operates 25 specialized capabilities across five integrated divisions, giving clients single-vendor accountability from initial architecture discovery through 24/7 production SRE support.
          </p>
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {FALLBACK_DIVISIONS.map((div) => (
              <Link
                key={div.slug}
                to={`/services/${div.slug}`}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 hover:border-[#D4A017] transition-colors"
              >
                <h3 className="font-display text-sm font-bold text-[#111827] dark:text-white">{div.name}</h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">{div.short_description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[#B8860B] dark:text-[#F5C542]">
                  <CheckCircle2 className="h-3.5 w-3.5" /> {div.services.length} capabilities
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section className="mt-16">
          <h2 className="font-display text-2xl font-extrabold text-[#111827] dark:text-white mb-8">
            Company Milestones
          </h2>
          <div className="space-y-6 border-l-2 border-[#D4A017]/50 pl-6">
            {MILESTONES.map((m) => (
              <div key={m.title}>
                <span className="text-xs font-bold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]">{m.date}</span>
                <h3 className="font-display text-lg font-bold text-[#111827] dark:text-white mt-0.5">{m.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
