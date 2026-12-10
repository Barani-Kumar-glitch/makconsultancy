import { DEFAULT_SITE_SETTINGS } from "../data/fallbackData";

const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://makconsultancyservices.com").replace(/\/$/, "");

export function canonicalUrl(path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${clean === "/" ? "" : clean}`;
}

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MAK Consultancy Services",
    url: SITE_URL,
    founder: {
      "@type": "Person",
      name: "ArunKumar Manimaran",
      jobTitle: "Founder & Managing Director",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9176371996",
      email: DEFAULT_SITE_SETTINGS.email,
      contactType: "sales",
      areaServed: "Worldwide",
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "MAK Consultancy Services",
    url: SITE_URL,
    telephone: "+91 9176371996",
    email: DEFAULT_SITE_SETTINGS.email,
    hasMap: DEFAULT_SITE_SETTINGS.google_maps_url,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Buildiyo",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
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
    provider: {
      "@type": "Organization",
      name: "MAK Consultancy Services",
    },
  };
}

export function buildProductJsonLd(name: string, description: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: canonicalUrl(path),
    brand: {
      "@type": "Brand",
      name: "MAK Consultancy Services",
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

export function buildArticleJsonLd(title: string, description: string, author: string, publishedAt: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    author: { "@type": "Person", name: author },
    datePublished: publishedAt,
    mainEntityOfPage: canonicalUrl(path),
    publisher: { "@type": "Organization", name: "MAK Consultancy Services" },
  };
}
