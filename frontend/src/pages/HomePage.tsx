import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Compass,
  Layers,
  Lock,
  Rocket,
  ShieldCheck,
  Sparkles,
  Headphones,
  Star,
} from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { AnimatedCounter, Reveal } from "../components/ui/MotionPrimitives";
import { EnquiryForm } from "../components/forms/LeadForms";
import {
  DEFAULT_SITE_SETTINGS,
  FALLBACK_BLOG_POSTS,
  FALLBACK_CASE_STUDIES,
  FALLBACK_DIVISIONS,
  FALLBACK_TESTIMONIALS,
} from "../data/fallbackData";
import { HOME_PAGE_KEYWORDS } from "../data/seoKeywords";
import { getBlogPosts, getCaseStudies, getDivisions, getTestimonials } from "../lib/api";
import {
  buildFaqJsonLd,
  buildLocalBusinessJsonLd,
  buildOrganizationJsonLd,
  buildWebSiteJsonLd,
} from "../lib/seo";
import type { BlogPost, CaseStudy, Division, Testimonial } from "../types";
import makLogoImg from "../assets/mak-logo.png";

const divisionIconMap: Record<string, typeof Code2> = {
  Code2,
  Bot,
  Layers,
  Cloud,
  Compass,
};

const PROCESS_STEPS = [
  { step: "01", title: "Discover", desc: "Stakeholder workshops, workflow audits, and clear problem framing." },
  { step: "02", title: "Strategize", desc: "Architecture blueprint, tech stack selection, and milestone roadmap." },
  { step: "03", title: "Design", desc: "Interactive prototypes, accessible UI systems, and schema modeling." },
  { step: "04", title: "Build", desc: "Agile full-stack engineering with automated testing & code reviews." },
  { step: "05", title: "Launch", desc: "Zero-downtime cloud deployment, SSL, SEO indexing, and telemetry." },
  { step: "06", title: "Support", desc: "24/7 monitoring, encrypted backups, and continuous optimization." },
];

const HOME_FAQS = [
  {
    question: "What services does MAK Consultancy Services provide?",
    answer:
      "MAK Consultancy Services (makconsultancyservices.com) delivers end-to-end IT solutions across five divisions: Software Development, Artificial Intelligence & Business Automation, SaaS & Proprietary Products, Cloud & Managed IT, and IT Consulting. Every custom engagement includes full source code ownership upon milestone completion.",
  },
  {
    question: "What proprietary software and AI products does MAK offer?",
    answer:
      "MAK offers three production platforms: MAK PulseOps ERP for multi-branch billing and inventory, MAK AssistAI Omnichannel for WhatsApp and web RAG chatbots, and MAK StayFlow Hospitality Suite for commission-free resort and hotel direct bookings.",
  },
  {
    question: "How long does it take to build and launch a custom platform with MAK?",
    answer:
      "Architecture discovery typically takes 1 to 2 weeks, and initial production releases ship within 4 to 10 weeks depending on project scope. Engagements are available via Custom Quote, Fixed Sprint audits, Advisory roadmaps, or SLA-backed SRE retainers.",
  },
  {
    question: "Who leads MAK Consultancy Services and where is the company located?",
    answer:
      "MAK Consultancy Services is led by Founder & Managing Director ArunKumar Manimaran (B.Tech., MS (USA)) out of Velachery in Chennai, Tamil Nadu, India, serving clients across India and worldwide. Reach the team directly at +91 9176371996 or makconsultancyservice@gmail.com.",
  },
];

const ENGAGEMENT_COMPARISON = [
  {
    model: "Custom Software & AI Delivery",
    bestFor: "Bespoke web/mobile apps, ERP modules, RAG chatbots & RPA",
    timeline: "1–2 wks discovery; 4–10 wks initial release",
    ownership: "100% client source code & IP ownership",
    pricing: "Custom Quote",
  },
  {
    model: "Proprietary SaaS & AI Suites",
    bestFor: "Hospitality direct booking, ERP billing & WhatsApp AI",
    timeline: "Rapid onboarding & white-label configuration",
    ownership: "Managed SaaS, dedicated VPC, or white-label license",
    pricing: "Starter / Growth / Enterprise tiers",
  },
  {
    model: "Cloud, DevOps & IT Advisory",
    bestFor: "Architecture audits, AWS/Azure/GCP migration & 24/7 SRE",
    timeline: "Fixed-sprint audits or ongoing monthly SLA",
    ownership: "Client-owned cloud accounts & encrypted backups",
    pricing: "Fixed Sprint / Advisory / Retainer",
  },
];

export function HomePage() {
  const [divisions, setDivisions] = useState<Division[]>(FALLBACK_DIVISIONS);
  const [caseStudies, setCaseStudies] = useState<CaseStudy[]>(FALLBACK_CASE_STUDIES);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(FALLBACK_TESTIMONIALS);
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_BLOG_POSTS.slice(0, 3));
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    getDivisions().then(setDivisions);
    getCaseStudies().then(setCaseStudies);
    getTestimonials().then(setTestimonials);
    getBlogPosts().then((all) => setPosts(all.slice(0, 3)));
  }, []);

  const currentTestimonial = testimonials[slide % Math.max(1, testimonials.length)];
  const homeFaqSchema = buildFaqJsonLd(HOME_FAQS);

  return (
    <>
      <SeoHead
        title="Custom Software & AI Automation in Chennai | MAK Consultancy"
        description="End-to-end custom software, WhatsApp AI chatbots, SaaS platforms & cloud DevOps in Chennai by MAK Consultancy Services. Book a consultation today."
        path="/"
        keywords={HOME_PAGE_KEYWORDS}
        jsonLd={[
          buildWebSiteJsonLd(),
          buildOrganizationJsonLd(),
          buildLocalBusinessJsonLd(),
          ...(homeFaqSchema ? [homeFaqSchema] : []),
        ]}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#FEFCE8]/40 to-white dark:from-[#0B0F19] dark:via-[#111827] dark:to-[#0B0F19] pt-10 pb-14 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-28">
        {/* Animated subtle gold glow orbs */}
        <motion.div
          animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#F5C542]/20 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-[#D4A017]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="md:col-span-7 lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D4A017]/40 bg-white/80 dark:bg-slate-900/80 px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" /> End-to-End Enterprise Technology Partner
              </span>
              <h1 className="mt-5 sm:mt-6 font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#111827] dark:text-white leading-[1.08]">
                Custom Software, <span className="text-gold-metallic">AI Automation</span> &amp; Cloud Platforms in Chennai
              </h1>
              <p className="mt-4 sm:mt-6 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                MAK Consultancy Services empowers ambitious businesses beyond basic websites—uniting
                custom software, applied AI, proprietary SaaS, resilient cloud infrastructure, and
                executive IT consulting under one accountable partner.
              </p>
              <div className="mt-7 sm:mt-9 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/contact#consultation"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-metallic px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-bold text-[#111827] shadow-gold transition-transform hover:-translate-y-0.5"
                >
                  Book a Consultation <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-6 sm:px-7 py-3.5 sm:py-4 text-sm font-semibold text-[#111827] dark:text-white hover:border-[#D4A017] transition-colors"
                >
                  Explore Services
                </Link>
              </div>
            </div>

            <div className="md:col-span-5 lg:col-span-4">
              <div className="rounded-3xl bg-white p-6 sm:p-8 shadow-premium ring-1 ring-[#D4A017]/30 text-center">
                <img
                  src={makLogoImg}
                  alt="MAK Consultancy Services"
                  width={857}
                  height={106}
                  decoding="async"
                  className="mx-auto h-10 sm:h-12 w-auto max-w-full object-contain"
                />
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#B8860B]">
                  Consultancy Services
                </p>
                <div className="mt-6 grid grid-cols-2 gap-3 text-left text-xs text-slate-600 border-t border-slate-100 pt-5">
                  <div>
                    <p className="font-bold text-[#111827]">Software &amp; SaaS</p>
                    <p className="text-[11px] text-slate-500">Web, Mobile &amp; APIs</p>
                  </div>
                  <div>
                    <p className="font-bold text-[#111827]">AI &amp; Cloud</p>
                    <p className="text-[11px] text-slate-500">Automation &amp; DevOps</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="border-y border-slate-200/80 dark:border-slate-800 bg-[#F9FAFB] dark:bg-[#111827]/60 py-8 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center">
            <div>
              <p className="font-display text-3xl font-extrabold text-gold-metallic">
                <AnimatedCounter target={5} />
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mt-1">Core IT Divisions</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-[#111827] dark:text-white">
                <AnimatedCounter target={25} suffix="+" />
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mt-1">Specialized Capabilities</p>
            </div>
            <div>
              <p className="font-display text-3xl font-extrabold text-[#111827] dark:text-white">
                <AnimatedCounter target={99} suffix=".9%" />
              </p>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mt-1">Cloud Uptime Architecture</p>
            </div>
            <div className="col-span-2 md:col-span-1 flex flex-col gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Trusted By</span>
              <div className="flex flex-wrap items-center gap-3">
                <Link to="/case-studies/mslotus-resorts-inn" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-[#111827] dark:text-white hover:border-[#D4A017]">
                  MSlotus Resorts &amp; Inn
                </Link>
                <Link to="/case-studies/pepper-cloude-restaurant" className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold text-[#111827] dark:text-white hover:border-[#D4A017]">
                  Pepper Cloude Restaurant
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Five Business Divisions */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
                Our 5 Practice Divisions
              </span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
                End-to-End Technology Capabilities Built for Growth
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {divisions.map((div, idx) => {
              const Icon = divisionIconMap[div.icon_name] || Code2;
              return (
                <Reveal key={div.slug} delay={idx * 0.06}>
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4A017] hover:shadow-premium">
                    <div>
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gold-subtle text-[#B8860B] dark:text-[#F5C542]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-[#111827] dark:text-white group-hover:text-[#B8860B] transition-colors">
                        <Link to={`/services/${div.slug}`}>{div.name}</Link>
                      </h3>
                      <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {div.short_description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {div.services.slice(0, 3).map((svc) => (
                          <li key={svc.slug}>
                            <Link
                              to={`/services/${div.slug}/${svc.slug}`}
                              className="inline-block rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-300 hover:border-[#D4A017] hover:text-[#B8860B] dark:hover:text-[#F5C542] transition-colors"
                            >
                              {svc.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <Link
                      to={`/services/${div.slug}`}
                      className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]"
                    >
                      Explore {div.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900/60 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
              <strong className="text-[#111827] dark:text-white">Popular Solutions:</strong>{" "}
              <Link to="/products/mak-stayflow" className="underline text-[#B8860B] dark:text-[#F5C542] hover:opacity-80">
                custom hotel booking software
              </Link>
              ,{" "}
              <Link to="/services/ai-automation/ai-chatbots" className="underline text-[#B8860B] dark:text-[#F5C542] hover:opacity-80">
                WhatsApp &amp; web AI chatbot development
              </Link>
              ,{" "}
              <Link to="/products/mak-pulseops-erp" className="underline text-[#B8860B] dark:text-[#F5C542] hover:opacity-80">
                multi-branch ERP &amp; GST billing
              </Link>
              , and{" "}
              <Link to="/case-studies/mslotus-resorts-inn" className="underline text-[#B8860B] dark:text-[#F5C542] hover:opacity-80">
                MSlotus resort booking case study
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Why MAK */}
      <section className="bg-[#111827] text-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F5C542]">Why MAK Consultancy Services</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold">
                Built on Engineering Rigor, Not Agency Shortcuts
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Rocket, title: "End-to-End Delivery", desc: "Strategy, UI/UX, full-stack engineering, AI, cloud deployment, and SLA support under one roof." },
              { icon: Layers, title: "Scalable Architecture", desc: "Modular Django, React, and PostgreSQL foundations ready to expand divisions and traffic." },
              { icon: Lock, title: "Security First", desc: "2FA admin, OWASP hardening, CSP, rate limiting, input sanitization, and encrypted daily backups." },
              { icon: Headphones, title: "Dedicated Support", desc: "Direct leadership accountability and responsive WhatsApp, email, and SLA support channels." },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 h-full">
                  <item.icon className="h-7 w-7 text-[#F5C542]" />
                  <h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="py-14 sm:py-20 lg:py-24 bg-[#F9FAFB] dark:bg-[#0B0F19]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">Delivery Methodology</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
                Six-Stage Execution From Idea to Scale
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
            {PROCESS_STEPS.map((p, idx) => (
              <Reveal key={p.step} delay={idx * 0.05}>
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 h-full">
                  <span className="font-display text-xs font-extrabold text-gold-metallic">{p.step}</span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#111827] dark:text-white">{p.title}</h3>
                  <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Scannable Engagement Model Comparison (SEO & GEO) */}
      <section className="py-14 sm:py-20 border-b border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
              Engagement Guide
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
              How Should You Engage MAK Consultancy Services?
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Businesses work with MAK Consultancy Services through bespoke project engineering, ready-to-deploy SaaS products, or SLA-backed cloud and advisory retainers. Every track is led directly by Founder &amp; MD ArunKumar Manimaran with transparent milestones.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-[#F9FAFB] dark:bg-slate-950 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="px-5 py-4">Engagement Track</th>
                  <th className="px-5 py-4">Best For</th>
                  <th className="px-5 py-4">Typical Timeline</th>
                  <th className="px-5 py-4">Ownership &amp; Hosting</th>
                  <th className="px-5 py-4">Pricing Model</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {ENGAGEMENT_COMPARISON.map((row) => (
                  <tr key={row.model} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                    <td className="px-5 py-4 font-display font-bold text-[#111827] dark:text-white">{row.model}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{row.bestFor}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{row.timeline}</td>
                    <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{row.ownership}</td>
                    <td className="px-5 py-4 font-semibold text-[#B8860B] dark:text-[#F5C542]">{row.pricing}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">Client Impact</span>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
                Featured Case Studies
              </h2>
            </div>
            <Link to="/case-studies" className="text-sm font-bold text-[#B8860B] dark:text-[#F5C542] inline-flex items-center gap-1">
              View All Case Studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {caseStudies.map((cs) => (
              <div key={cs.slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-sm hover:shadow-premium transition-shadow">
                <div className="flex items-center justify-between text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                  <span>{cs.industry_name}</span>
                  <span>{cs.launch_date}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold text-[#111827] dark:text-white">{cs.client_name}</h3>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{cs.client_overview}</p>
                <ul className="mt-4 space-y-1.5">
                  {cs.services_provided.slice(0, 3).map((sp) => (
                    <li key={sp} className="flex items-center gap-2 text-xs text-slate-700 dark:text-slate-300">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#D4A017] shrink-0" /> {sp}
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/case-studies/${cs.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#111827] dark:text-[#F5C542] hover:text-[#B8860B]"
                >
                  Read {cs.client_name} Case Study <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      {currentTestimonial && (
        <section className="bg-[#F9FAFB] dark:bg-[#111827]/70 py-16 border-y border-slate-200 dark:border-slate-800">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 text-center">
            <div className="flex justify-center gap-1 mb-4">
              {Array.from({ length: currentTestimonial.rating }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-[#D4A017] text-[#D4A017]" />
              ))}
            </div>
            <blockquote className="font-display text-xl sm:text-2xl font-semibold text-[#111827] dark:text-white leading-relaxed">
              &ldquo;{currentTestimonial.quote}&rdquo;
            </blockquote>
            <p className="mt-4 text-sm font-bold text-[#B8860B] dark:text-[#F5C542]">
              {currentTestimonial.client_name} &middot; {currentTestimonial.company}
            </p>
            <p className="text-xs text-slate-500">{currentTestimonial.role}</p>
            {testimonials.length > 1 && (
              <div className="mt-6 flex justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous testimonial"
                  onClick={() => setSlide((s) => (s - 1 + testimonials.length) % testimonials.length)}
                  className="p-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#D4A017]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next testimonial"
                  onClick={() => setSlide((s) => (s + 1) % testimonials.length)}
                  className="p-2 rounded-full border border-slate-300 dark:border-slate-700 hover:border-[#D4A017]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Latest Blog Posts */}
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">Insights</span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-[#111827] dark:text-white">Latest From Our Blog</h2>
            </div>
            <Link to="/blog" className="text-sm font-bold text-[#B8860B] dark:text-[#F5C542] inline-flex items-center gap-1">
              All Articles <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#D4A017] transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                    {post.category_name} &middot; {post.reading_time_minutes} min read
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#111827] dark:text-white">{post.title}</h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 line-clamp-3">{post.excerpt}</p>
                </div>
                <span className="mt-5 text-xs font-bold text-[#111827] dark:text-white inline-flex items-center gap-1">
                  Read Article <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* GEO Direct-Answer FAQs */}
      <section className="py-14 sm:py-20 bg-[#F9FAFB] dark:bg-[#111827]/60 border-t border-slate-200/80 dark:border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
              Quick Answers
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827] dark:text-white">
              Frequently Asked Questions About MAK Consultancy Services
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {HOME_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6"
              >
                <h3 className="font-display text-lg font-bold text-[#111827] dark:text-white">
                  {faq.question}
                </h3>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Band with Enquiry Form */}
      <section className="py-14 sm:py-20 bg-gradient-to-br from-[#111827] via-[#1F2937] to-[#111827] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F5C542]">
              <ShieldCheck className="h-4 w-4" /> Start Your Engagement
            </span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-extrabold">
              Ready to Architect Your Next Digital Advantage?
            </h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Share your requirements for custom software, AI automation, SaaS engineering, or cloud
              modernization. Every submission is logged securely with instant confirmation.
            </p>
            <div className="mt-8 space-y-2 text-sm text-slate-300">
              <p><strong className="text-white">Direct Contact:</strong> ArunKumar Manimaran (Founder &amp; MD)</p>
              <p><strong className="text-white">Phone / WhatsApp:</strong> +91 9176371996</p>
              <p><strong className="text-white">Email:</strong> {DEFAULT_SITE_SETTINGS.email}</p>
            </div>
          </div>
          <div className="rounded-2xl bg-white dark:bg-slate-900 p-6 sm:p-8 text-[#111827] dark:text-white shadow-2xl">
            <h3 className="font-display text-xl font-bold mb-4">Quick Project Enquiry</h3>
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
