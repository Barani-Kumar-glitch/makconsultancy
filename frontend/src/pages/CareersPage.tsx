import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Briefcase, HeartHandshake, MapPin } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_JOBS } from "../data/fallbackData";
import { CAREER_CANDIDATE_KEYWORDS } from "../data/seoKeywords";
import { getJobs } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { JobOpening } from "../types";

export function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>(FALLBACK_JOBS);
  const [deptFilter, setDeptFilter] = useState("all");
  const [locFilter, setLocFilter] = useState("all");

  useEffect(() => {
    getJobs().then(setJobs);
  }, []);

  const departments = Array.from(new Set(jobs.map((j) => j.department)));
  const locations = Array.from(new Set(jobs.map((j) => j.location)));

  const filtered = jobs.filter((j) => {
    if (deptFilter !== "all" && j.department !== deptFilter) return false;
    if (locFilter !== "all" && j.location !== locFilter) return false;
    return true;
  });

  return (
    <>
      <SeoHead
        title="Careers at MAK Consultancy Services | Join Our Engineering & Growth Team"
        description="MAK Consultancy Services (www.makconsultancyservices.com) is actively expanding across all IT services and SaaS products. Explore open roles or submit an open application."
        path="/careers"
        keywords={CAREER_CANDIDATE_KEYWORDS}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Careers", path: "/careers" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Careers" }]} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
          We Are Hiring
        </span>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Build High-Impact Software &amp; AI Products With MAK
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          MAK Consultancy Services is actively expanding across Software Development, AI &amp; Automation,
          SaaS Products, Cloud/DevOps, and Digital Transformation.
        </p>

        {/* Culture & Benefits */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Engineering Ownership", desc: "Work directly with architects and founders on end-to-end production systems." },
            { title: "Hybrid & Remote Flexibility", desc: "Outcome-focused engineering culture with flexible hybrid arrangements." },
            { title: "Continuous Upskilling", desc: "Hands-on exposure to Django, React, AWS, Docker, and production AI stacks." },
          ].map((b) => (
            <div key={b.title} className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6 bg-[#F9FAFB] dark:bg-slate-900">
              <HeartHandshake className="h-6 w-6 text-[#D4A017]" />
              <h2 className="mt-3 font-display text-lg font-bold">{b.title}</h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-3">
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              aria-label="Filter by department"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold"
            >
              <option value="all">All Departments</option>
              {departments.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <select
              value={locFilter}
              onChange={(e) => setLocFilter(e.target.value)}
              aria-label="Filter by location"
              className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold"
            >
              <option value="all">All Locations</option>
              {locations.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>

          <Link
            to="/careers/open-application"
            className="rounded-xl bg-gold-metallic px-5 py-2.5 text-xs font-bold text-[#111827]"
          >
            Submit Open Application
          </Link>
        </div>

        {/* Open Positions */}
        <div className="mt-8 space-y-4">
          {filtered.map((job) => (
            <Link
              key={job.slug}
              to={`/careers/${job.slug}`}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#D4A017] transition-all"
            >
              <div>
                <h2 className="font-display text-xl font-bold text-[#111827] dark:text-white">{job.title}</h2>
                <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1"><Briefcase className="h-3.5 w-3.5 text-[#D4A017]" /> {job.department}</span>
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5 text-[#D4A017]" /> {job.location}</span>
                  <span>{job.employment_type} &middot; {job.experience_level}</span>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[#B8860B] dark:text-[#F5C542]">
                View &amp; Apply <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
