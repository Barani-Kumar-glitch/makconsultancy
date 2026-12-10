import { Helmet } from "react-helmet-async";
import { canonicalUrl } from "../../lib/seo";

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  noIndex?: boolean;
}

export function SeoHead({ title, description, path, type = "website", jsonLd, noIndex = false }: SeoHeadProps) {
  const canonical = canonicalUrl(path);
  const googleVerify = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || "";
  const bingVerify = import.meta.env.VITE_BING_VERIFICATION || "";
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {googleVerify && <meta name="google-site-verification" content={googleVerify} />}
      {bingVerify && <meta name="msvalidate.01" content={bingVerify} />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="MAK Consultancy Services" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
