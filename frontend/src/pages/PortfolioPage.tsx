import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_DIVISIONS, FALLBACK_INDUSTRIES, FALLBACK_PROJECTS } from "../data/fallbackData";
import { getProjects } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Project } from "../types";

export function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS);
  const [divFilter, setDivFilter] = useState("all");
  const [indFilter, setIndFilter] = useState("all");

  useEffect(() => {
    getProjects().then(setProjects);
  }, []);

  const filtered = projects.filter((p) => {
    if (divFilter !== "all" && p.division_slug !== divFilter) return false;
    if (indFilter !== "all" && p.industry_slug !== indFilter) return false;
    return true;
  });

  return (
    <>
      <SeoHead
        title="Software & Web Delivery Portfolio | MAK Consultancy Services"
        description="Explore live software, resort booking & restaurant web platforms delivered by MAK Consultancy Services in Chennai since our July 2026 division launch."
        path="/portfolio"
        keywords={[
          "MAK Consultancy Services portfolio",
          "software development portfolio Chennai",
          "hospitality web applications India",
          "restaurant digital platforms Tamil Nadu",
          "custom web portal projects",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Portfolio" }]} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
          Software Services Division Launched July 2026
        </span>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Selected Client Portfolio
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Published client deliveries managed dynamically through our admin portfolio engine.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <select
            value={divFilter}
            onChange={(e) => setDivFilter(e.target.value)}
            aria-label="Filter by division"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold"
          >
            <option value="all">All Divisions</option>
            {FALLBACK_DIVISIONS.map((d) => (
              <option key={d.slug} value={d.slug}>{d.name}</option>
            ))}
          </select>
          <select
            value={indFilter}
            onChange={(e) => setIndFilter(e.target.value)}
            aria-label="Filter by industry"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold"
          >
            <option value="all">All Industries</option>
            {FALLBACK_INDUSTRIES.map((i) => (
              <option key={i.slug} value={i.slug}>{i.name}</option>
            ))}
          </select>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {filtered.map((proj) => (
            <Link
              key={proj.slug}
              to={`/portfolio/${proj.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 hover:border-[#D4A017] hover:shadow-premium transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-semibold text-[#B8860B] dark:text-[#F5C542]">{proj.industry_name}</span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {proj.launch_date}
                  </span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] dark:text-white">{proj.title}</h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{proj.summary}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {proj.technologies.map((t) => (
                    <span key={t.slug} className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-semibold">
                      {t.name}
                    </span>
                  ))}
                </div>
              </div>
              <span className="mt-6 inline-flex items-center gap-1 text-xs font-bold text-[#B8860B] dark:text-[#F5C542]">
                View Project Details <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
