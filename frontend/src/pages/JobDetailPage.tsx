import { useEffect, useState, type FormEvent } from "react";
import { Link, useParams } from "react-router-dom";
import { CheckCircle2, Send } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_JOBS } from "../data/fallbackData";
import { getJobBySlug, submitMultipartLead } from "../lib/api";
import { trackFormSubmission } from "../lib/analytics";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { JobOpening } from "../types";

export function JobDetailPage() {
  const { jobSlug = "" } = useParams();
  const isOpenApp = jobSlug === "open-application";
  const [job, setJob] = useState<JobOpening | undefined>(() =>
    isOpenApp ? undefined : FALLBACK_JOBS.find((j) => j.slug === jobSlug)
  );
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [links, setLinks] = useState<{ mailtoHref: string; whatsappHref: string } | null>(null);

  useEffect(() => {
    if (!isOpenApp) {
      getJobBySlug(jobSlug).then((j) => {
        if (j) setJob(j);
      });
    }
  }, [jobSlug, isOpenApp]);

  const title = isOpenApp ? "Open Application" : job?.title || "Career Opportunity";

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");
    const fd = new FormData(e.currentTarget);
    if (!isOpenApp && job) {
      fd.set("job_slug", job.slug);
    }
    try {
      const res = await submitMultipartLead("/job-applications/", fd);
      trackFormSubmission("job_application", title);
      setLinks({ mailtoHref: res.mailtoHref, whatsappHref: res.whatsappHref });
      setStatus("done");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Could not submit application.");
      setStatus("error");
    }
  };

  return (
    <>
      <SeoHead
        title={`${title} | Careers at MAK Consultancy Services`}
        description={job?.summary || "Submit an open application to join MAK Consultancy Services."}
        path={`/careers/${jobSlug}`}
        jsonLd={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: title, path: `/careers/${jobSlug}` },
        ])}
      />
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Careers", to: "/careers" }, { label: title }]} />

        <h1 className="font-display text-4xl font-extrabold text-[#111827] dark:text-white">{title}</h1>
        {job ? (
          <>
            <p className="mt-2 text-sm font-semibold text-[#B8860B] dark:text-[#F5C542]">
              {job.department} &middot; {job.location} &middot; {job.employment_type} &middot; {job.experience_level}
            </p>
            <p className="mt-4 text-slate-600 dark:text-slate-300 leading-relaxed">{job.summary}</p>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h2 className="font-display text-lg font-bold mb-3">Responsibilities</h2>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {job.responsibilities.map((r) => <li key={r}>&bull; {r}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <h2 className="font-display text-lg font-bold mb-3">Requirements</h2>
                <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                  {job.requirements.map((r) => <li key={r}>&bull; {r}</li>)}
                </ul>
              </div>
            </div>
          </>
        ) : (
          <p className="mt-4 text-slate-600 dark:text-slate-300">
            Don&apos;t see an exact match? Share your resume and strengths—we review exceptional engineering, AI, design, and growth talent year-round.
          </p>
        )}

        <section className="mt-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-[#F9FAFB] dark:bg-slate-900 p-8">
          <h2 className="font-display text-2xl font-bold mb-6">Apply Now</h2>
          {status === "done" ? (
            <div className="space-y-3 text-emerald-700 dark:text-emerald-300">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-5 w-5" /> Application prepared! Send directly to our hiring desk with your resume attached:
              </div>
              {links && (
                <div className="flex flex-wrap gap-3">
                  <a href={links.mailtoHref} className="rounded-xl bg-[#111827] px-4 py-2 text-xs font-bold text-white">
                    Open Email to Send Resume
                  </a>
                  <a href={links.whatsappHref} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white">
                    Notify via WhatsApp
                  </a>
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input name="full_name" required placeholder="Full Name *" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm" />
                <input name="email" type="email" required placeholder="Email Address *" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm" />
                <input name="phone" required placeholder="Phone Number *" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm" />
                <input name="linkedin_url" placeholder="LinkedIn / GitHub URL" className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm" />
              </div>
              <textarea name="cover_letter" rows={4} placeholder="Why are you excited to join MAK Consultancy Services?" className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-4 py-2.5 text-sm" />
              <div>
                <label className="block text-xs font-semibold mb-1">Upload Resume (PDF or DOCX, max 5MB) *</label>
                <input name="resume" type="file" required accept=".pdf,.docx" className="text-sm" />
              </div>
              {status === "error" && <p className="text-xs text-red-600">{errorMsg}</p>}
              <button type="submit" disabled={status === "submitting"} className="inline-flex items-center gap-2 rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827]">
                <Send className="h-4 w-4" /> {status === "submitting" ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          )}
        </section>

        <div className="mt-8">
          <Link to="/careers" className="text-sm font-semibold text-[#B8860B]">&larr; Back to All Open Roles</Link>
        </div>
      </div>
    </>
  );
}
