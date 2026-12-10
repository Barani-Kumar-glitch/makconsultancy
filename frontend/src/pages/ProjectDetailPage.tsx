import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_PROJECTS } from "../data/fallbackData";
import { getProjectBySlug } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { Project } from "../types";

export function ProjectDetailPage() {
  const { projectSlug = "" } = useParams();
  const [project, setProject] = useState<Project | undefined>(() =>
    FALLBACK_PROJECTS.find((p) => p.slug === projectSlug)
  );

  useEffect(() => {
    getProjectBySlug(projectSlug).then((p) => {
      if (p) setProject(p);
    });
  }, [projectSlug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Project Not Found</h1>
        <Link to="/portfolio" className="mt-4 inline-block text-[#B8860B]">Back to Portfolio</Link>
      </div>
    );
  }

  const path = `/portfolio/${project.slug}`;

  return (
    <>
      <SeoHead
        title={project.meta_title || `${project.title} | MAK Portfolio`}
        description={project.meta_description || project.summary}
        path={path}
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Portfolio", path: "/portfolio" },
          { name: project.title, path },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Portfolio", to: "/portfolio" }, { label: project.title }]} />
        <div className="flex flex-wrap gap-3 text-xs font-bold uppercase tracking-wider text-[#B8860B] dark:text-[#F5C542]">
          <span>{project.client_name}</span>
          <span>&middot;</span>
          <span>{project.industry_name}</span>
          <span>&middot;</span>
          <span>Launched {project.launch_date}</span>
        </div>
        <h1 className="mt-2 font-display text-4xl font-extrabold text-[#111827] dark:text-white">{project.title}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{project.summary}</p>

        <div className="mt-10 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-display text-xl font-bold mb-2">Challenge</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.challenge}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-display text-xl font-bold mb-2">Solution</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.solution}</p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
            <h2 className="font-display text-xl font-bold mb-2">Results</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{project.results}</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <span key={t.slug} className="rounded-lg bg-gold-subtle px-3 py-1.5 text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
              {t.name}
            </span>
          ))}
        </div>

        <div className="mt-10">
          <Link to="/contact#enquiry" className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3.5 text-sm font-bold text-[#111827]">
            Start a Similar Project <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </>
  );
}
