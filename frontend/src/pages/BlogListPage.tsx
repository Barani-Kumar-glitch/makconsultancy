import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_BLOG_POSTS } from "../data/fallbackData";
import { getBlogPosts } from "../lib/api";
import { buildBreadcrumbJsonLd } from "../lib/seo";
import type { BlogPost } from "../types";

const PAGE_SIZE = 4;

export function BlogListPage() {
  const [posts, setPosts] = useState<BlogPost[]>(FALLBACK_BLOG_POSTS);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getBlogPosts().then(setPosts);
  }, []);

  const categories = Array.from(new Set(posts.map((p) => p.category_name))).filter(Boolean);
  const filtered = posts.filter((p) => {
    const matchesCat = category === "all" || p.category_name === category;
    const q = query.trim().toLowerCase();
    const matchesQ = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
    return matchesCat && matchesQ;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <>
      <SeoHead
        title="Engineering & Technology Blog | MAK Consultancy Services"
        description="Insights on cloud-native architecture, AI automation, Django enterprise engineering, SME digital transformation, and SaaS MVPs from www.makconsultancyservices.com."
        path="/blog"
        keywords={[
          "MAK Consultancy Services blog",
          "cloud native architecture 2026",
          "AI automation cost reduction",
          "Django enterprise apps vs Node.js",
          "SME digital transformation India",
          "SaaS MVP to multi-tenant scale",
        ]}
        jsonLd={buildBreadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])}
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
          Launched 2026 &middot; MAK Editorial
        </span>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-extrabold text-[#111827] dark:text-white">
          Technology Insights &amp; Engineering Playbooks
        </h1>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => { setCategory("all"); setPage(1); }}
              className={`rounded-xl px-4 py-2 text-xs font-bold ${category === "all" ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"}`}
            >
              All Topics
            </button>
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCategory(c); setPage(1); }}
                className={`rounded-xl px-4 py-2 text-xs font-bold ${category === c ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => { setQuery(e.target.value); setPage(1); }}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-9 pr-4 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {paged.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-7 hover:border-[#D4A017] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#B8860B] dark:text-[#F5C542]">
                  <span>{post.category_name}</span>
                  <span>{post.reading_time_minutes} min read</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#111827] dark:text-white">{post.title}</h2>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">{post.excerpt}</p>
              </div>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                <span>By {post.author_name}</span>
                <span className="font-bold text-[#111827] dark:text-white inline-flex items-center gap-1">
                  Read More <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-10 flex justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPage(idx + 1)}
                className={`h-9 w-9 rounded-lg text-xs font-bold ${
                  page === idx + 1 ? "bg-gold-metallic text-[#111827]" : "border border-slate-200 dark:border-slate-700"
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
