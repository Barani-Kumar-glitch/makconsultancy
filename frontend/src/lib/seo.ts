import { DEFAULT_SITE_SETTINGS } from "../data/fallbackData";
import { CORE_SITE_KEYWORDS, HOME_PAGE_KEYWORDS } from "../data/seoKeywords";

const SITE_URL = (import.meta.env.ORIGIN_SITE_URL || "https://makconsultancyservices.com").replace(/\/$/, "");

export const DEFAULT_SEO_KEYWORDS = CORE_SITE_KEYWORDS;

export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "MAK Consultancy Services",
    alternateName: ["www.makconsultancyservices.com", "makconsultancyservices.com", "MAK Consultancy"],
    url: `${SITE_URL}/`,
    keywords: HOME_PAGE_KEYWORDS.join(", "),
    publisher: {
      "@type": "Organization",
      name: "MAK Consultancy Services",
      url: SITE_URL,
    },
  };
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MAK Consultancy Services",
    alternateName: ["www.makconsultancyservices.com", "makconsultancyservices.com"],
    url: SITE_URL,
    logo: canonicalUrl("/mak-logo.png"),
    email: DEFAULT_SITE_SETTINGS.email,
    sameAs: [
      ...Object.values(DEFAULT_SITE_SETTINGS.social_links || {}).filter(Boolean),
      ...(DEFAULT_SITE_SETTINGS.google_maps_url ? [DEFAULT_SITE_SETTINGS.google_maps_url] : []),
    ],
    founder: {
      "@type": "Person",
      name: "ArunKumar Manimaran",
      jobTitle: "Founder & Managing Director",
      description: "B.Tech., MS (USA) — Founder & Managing Director of MAK Consultancy Services.",
    },
    knowsAbout: [
      "Custom Software Engineering",
      "Artificial Intelligence & RAG Chatbots",
      "Workflow & Process Automation",
      "Multi-Tenant SaaS Platforms",
      "Cloud Infrastructure & DevOps",
      "IT Consulting & Digital Transformation",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "155, Spic Nagar, C Block, Sarathy Nagar, Velachery",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600042",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9176371996",
      email: DEFAULT_SITE_SETTINGS.email,
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Tamil"],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MAK Consultancy Services",
    url: SITE_URL,
    image: canonicalUrl("/mak-logo.png"),
    telephone: "+91 9176371996",
    email: DEFAULT_SITE_SETTINGS.email,
    priceRange: "$$",
    hasMap: DEFAULT_SITE_SETTINGS.google_maps_url,
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.974614037666733,
      longitude: 80.22109929479863,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "155, Spic Nagar, C Block, Sarathy Nagar, Velachery",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600042",
      addressCountry: "IN",
    },
    areaServed: ["Chennai", "Tamil Nadu", "India", "Worldwide"],
    sameAs: Object.values(DEFAULT_SITE_SETTINGS.social_links || {}).filter(Boolean),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildServiceJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: canonicalUrl(path),
    areaServed: "Worldwide",
    provider: {
      "@type": "Organization",
      name: "MAK Consultancy Services",
      url: SITE_URL,
    },
  };
}

export function buildProductJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: canonicalUrl("/mak-logo.png"),
    url: canonicalUrl(path),
    brand: {
      "@type": "Brand",
      name: "MAK Consultancy Services",
    },
    offers: {
      "@type": "Offer",
      url: canonicalUrl(path),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "MAK Consultancy Services",
      },
    },
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleJsonLd(
  title: string,
  description: string,
  author: string,
  publishedAt: string,
  path: string,
  keywords: string[] = []
) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: canonicalUrl("/mak-logo.png"),
    keywords: keywords.length ? keywords.join(", ") : DEFAULT_SEO_KEYWORDS.join(", "),
    author: { "@type": "Person", name: author },
    datePublished: publishedAt,
    dateModified: publishedAt,
    mainEntityOfPage: canonicalUrl(path),
    publisher: {
      "@type": "Organization",
      name: "MAK Consultancy Services",
      logo: {
        "@type": "ImageObject",
        url: canonicalUrl("/mak-logo.png"),
      },
    },
  };
}
