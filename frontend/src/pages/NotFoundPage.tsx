import { Link } from "react-router-dom";
import { SeoHead } from "../components/seo/SeoHead";

export function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found | MAK Consultancy Services" description="The requested page could not be found." path="/404" noIndex />
      <div className="mx-auto max-w-3xl px-4 py-28 text-center">
        <p className="font-display text-6xl font-extrabold text-gold-metallic">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold">Page Not Found</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">The page you are looking for may have moved or does not exist.</p>
        <Link to="/" className="mt-6 inline-block rounded-xl bg-gold-metallic px-6 py-3 text-sm font-bold text-[#111827]">
          Return Home
        </Link>
      </div>
    </>
  );
}
