import {
  DEFAULT_SITE_SETTINGS,
  FALLBACK_BLOG_POSTS,
  FALLBACK_CASE_STUDIES,
  FALLBACK_DIVISIONS,
  FALLBACK_INDUSTRIES,
  FALLBACK_JOBS,
  FALLBACK_PARTNERS,
  FALLBACK_PRODUCTS,
  FALLBACK_PROJECTS,
  FALLBACK_SERVICES,
  FALLBACK_SOLUTIONS,
  FALLBACK_TECHNOLOGIES,
  FALLBACK_TESTIMONIALS,
} from "../data/fallbackData";
import type {
  BlogPost,
  CaseStudy,
  Division,
  Industry,
  JobOpening,
  Partner,
  Product,
  Project,
  Service,
  SiteSettings,
  Solution,
  Technology,
  Testimonial,
} from "../types";

export const API_BASE = "";

export async function getSiteSettings(): Promise<SiteSettings> {
  return DEFAULT_SITE_SETTINGS;
}

export async function getDivisions(): Promise<Division[]> {
  return FALLBACK_DIVISIONS;
}

export async function getDivisionBySlug(slug: string): Promise<Division | undefined> {
  return FALLBACK_DIVISIONS.find((d) => d.slug === slug);
}

export async function getServices(divisionSlug?: string): Promise<Service[]> {
  return divisionSlug
    ? FALLBACK_SERVICES.filter((s) => s.division_slug === divisionSlug)
    : FALLBACK_SERVICES;
}

export async function getServiceBySlug(slug: string): Promise<Service | undefined> {
  return FALLBACK_SERVICES.find((s) => s.slug === slug);
}

export async function getProducts(divisionSlug?: string): Promise<Product[]> {
  return divisionSlug
    ? FALLBACK_PRODUCTS.filter((p) => p.division_slug === divisionSlug)
    : FALLBACK_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  return FALLBACK_PRODUCTS.find((p) => p.slug === slug);
}

export async function getSolutions(): Promise<Solution[]> {
  return FALLBACK_SOLUTIONS;
}

export async function getSolutionBySlug(slug: string): Promise<Solution | undefined> {
  return FALLBACK_SOLUTIONS.find((s) => s.slug === slug);
}

export async function getIndustries(): Promise<Industry[]> {
  return FALLBACK_INDUSTRIES;
}

export async function getIndustryBySlug(slug: string): Promise<Industry | undefined> {
  return FALLBACK_INDUSTRIES.find((i) => i.slug === slug);
}

export async function getTechnologies(): Promise<Technology[]> {
  return FALLBACK_TECHNOLOGIES;
}

export async function getProjects(): Promise<Project[]> {
  return FALLBACK_PROJECTS;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  return FALLBACK_PROJECTS.find((p) => p.slug === slug);
}

export async function getCaseStudies(): Promise<CaseStudy[]> {
  return FALLBACK_CASE_STUDIES;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  return FALLBACK_CASE_STUDIES.find((c) => c.slug === slug);
}

export async function getBlogPosts(): Promise<BlogPost[]> {
  return FALLBACK_BLOG_POSTS;
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | undefined> {
  return FALLBACK_BLOG_POSTS.find((b) => b.slug === slug);
}

export async function getJobs(): Promise<JobOpening[]> {
  return FALLBACK_JOBS;
}

export async function getJobBySlug(slug: string): Promise<JobOpening | undefined> {
  return FALLBACK_JOBS.find((j) => j.slug === slug);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return FALLBACK_TESTIMONIALS;
}

export async function getPartners(): Promise<Partner[]> {
  return FALLBACK_PARTNERS;
}

function saveStaticSubmission(kind: string, payload: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  try {
    const existing = JSON.parse(localStorage.getItem("mak_static_submissions") || "[]");
    existing.unshift({ kind, payload, submittedAt: new Date().toISOString() });
    localStorage.setItem("mak_static_submissions", JSON.stringify(existing.slice(0, 25)));
  } catch {
    // Ignore storage quota errors
  }
}

export function buildStaticLeadLinks(subject: string, payload: Record<string, unknown>) {
  const summary = Object.entries(payload)
    .filter(([k, v]) => k !== "website_hp" && v !== undefined && v !== null && String(v).trim() !== "")
    .map(([k, v]) => `${k.replace(/_/g, " ")}: ${String(v)}`)
    .join("\n");
  const mailtoHref = `mailto:arunkumar@makconsultancyservices.com?subject=${encodeURIComponent(
    `[MAK Website] ${subject}`
  )}&body=${encodeURIComponent(summary)}`;
  const whatsappHref = `https://wa.me/919176371996?text=${encodeURIComponent(
    `Hello MAK Consultancy Services (${subject}):\n${summary}`
  )}`;
  return { mailtoHref, whatsappHref };
}

export async function submitJsonLead(endpoint: string, payload: Record<string, unknown>) {
  if (payload.website_hp) {
    throw new Error("Spam submission detected.");
  }
  const cleanPayload = { ...payload };
  delete cleanPayload.website_hp;

  saveStaticSubmission(endpoint, cleanPayload);

  const externalEndpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (externalEndpoint) {
    await fetch(externalEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ source: endpoint, ...cleanPayload }),
    });
  }
  return { ok: true, ...buildStaticLeadLinks(endpoint.replace(/\//g, ""), cleanPayload) };
}

export async function submitMultipartLead(endpoint: string, formData: FormData) {
  if (formData.get("website_hp")) {
    throw new Error("Spam submission detected.");
  }
  const summaryObj: Record<string, unknown> = {};
  for (const [key, value] of formData.entries()) {
    if (key === "website_hp") continue;
    if (value instanceof File) {
      if (value.size > 5 * 1024 * 1024) {
        throw new Error("Attached file exceeds the 5MB limit.");
      }
      if (value.name) summaryObj[key] = value.name;
    } else {
      summaryObj[key] = value;
    }
  }

  saveStaticSubmission(endpoint, summaryObj);

  const externalEndpoint = import.meta.env.VITE_FORM_ENDPOINT;
  if (externalEndpoint) {
    await fetch(externalEndpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    });
  }
  return { ok: true, ...buildStaticLeadLinks(endpoint.replace(/\//g, ""), summaryObj) };
}
