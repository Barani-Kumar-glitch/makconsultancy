import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_TECHNOLOGIES } from "../data/fallbackData";
import { getTechnologies } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Technology } from "../types";

const CATEGORIES: Technology["category"][] = [
  "Frontend",
  "Backend",
  "Mobile",
  "Databases",
  "Cloud/DevOps",
  "AI/ML",
  "Security",
];

export function TechnologiesPage() {
  const [techs, setTechs] = useState<Technology[]>(FALLBACK_TECHNOLOGIES);
  const [activeCat, setActiveCat] = useState<string>("All");

  useEffect(() => {
    getTechnologies().then(setTechs);
  }, []);

  const categoriesToShow = activeCat === "All" ? CATEGORIES : CATEGORIES.filter((c) => c === activeCat);

  return (
    <>
      <SeoHead
        title="React, Django, AI & AWS Tech Stack | MAK Consultancy Services"
        description="Explore MAK Consultancy Services' production stack across React, TypeScript, Python, Django, FastAPI, PostgreSQL, AWS, Docker, PyTorch & LangChain."
        path="/technologies"
        keywords={techs.map((t) => `${t.name} ${t.category} development`)}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Technologies", path: "/technologies" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Technologies" }]} />
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Modern Enterprise Technology Stack
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Every stack choice is evaluated for performance, security posture, developer velocity, and long-term maintainability.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {["All", ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                activeCat === cat ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-12">
          {categoriesToShow.map((cat) => {
            const list = techs.filter((t) => t.category === cat);
            if (!list.length) return null;
            return (
              <section key={cat}>
                <h2 className="font-display text-2xl font-bold mb-5 text-[#111827] dark:text-white">{cat}</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {list.map((tech) => (
                    <div key={tech.slug} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 hover:border-[#D4A017] transition-all">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-subtle font-display font-extrabold text-sm text-[#B8860B] dark:text-[#F5C542]">
                        {tech.name.slice(0, 2).toUpperCase()}
                      </div>
                      <h3 className="mt-3 font-display text-lg font-bold">{tech.name}</h3>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{tech.description}</p>
                      <div className="mt-4 flex gap-3 text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                        <Link to="/services">Services</Link>
                        <span>&middot;</span>
                        <Link to="/portfolio">Projects</Link>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
