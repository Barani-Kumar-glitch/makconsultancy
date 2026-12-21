import { Helmet } from "react-helmet-async";
import { GA4_ID } from "../../lib/analytics";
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
  const ogImage = canonicalUrl("/mak-logo.png");
  const googleVerify = import.meta.env.VITE_GOOGLE_SITE_VERIFICATION || "";
  const bingVerify = import.meta.env.VITE_BING_VERIFICATION || "";
  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : [];

  return (
    <Helmet>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta
        name="robots"
        content={
          noIndex
            ? "noindex, nofollow"
            : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
        }
      />
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang="en" href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      {googleVerify && <meta name="google-site-verification" content={googleVerify} />}
      {bingVerify && <meta name="msvalidate.01" content={bingVerify} />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="MAK Consultancy Services" />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:alt" content="MAK Consultancy Services Logo" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {GA4_ID && (
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`} />
      )}
      {GA4_ID && (
        <script>
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', ${JSON.stringify(GA4_ID)});`}
        </script>
      )}

      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
}
