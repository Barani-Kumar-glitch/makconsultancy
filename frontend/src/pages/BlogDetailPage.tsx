import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Clock, Share2, User } from "lucide-react";
import { SeoHead } from "../components/seo/SeoHead";
import { Breadcrumbs } from "../components/layout/Breadcrumbs";
import { FALLBACK_BLOG_POSTS } from "../data/fallbackData";
import { getBlogPostBySlug, getBlogPosts } from "../lib/api";
import { buildArticleJsonLd, buildBreadcrumbJsonLd, canonicalUrl } from "../lib/seo";
import type { BlogPost } from "../types";

export function BlogDetailPage() {
  const { postSlug = "" } = useParams();
  const [post, setPost] = useState<BlogPost | undefined>(() =>
    FALLBACK_BLOG_POSTS.find((p) => p.slug === postSlug)
  );
  const [allPosts, setAllPosts] = useState<BlogPost[]>(FALLBACK_BLOG_POSTS);

  useEffect(() => {
    getBlogPostBySlug(postSlug).then((p) => {
      if (p) setPost(p);
    });
    getBlogPosts().then(setAllPosts);
  }, [postSlug]);

  const headings = useMemo(() => {
    if (!post?.content_html) return [];
    const matches = Array.from(post.content_html.matchAll(/<h2[^>]*>(.*?)<\/h2>/gi));
    return matches.map((m) => m[1].replace(/<[^>]+>/g, ""));
  }, [post]);

  if (!post) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Article Not Found</h1>
        <Link to="/blog" className="mt-4 inline-block text-[#B8860B]">Back to Blog</Link>
      </div>
    );
  }

  const path = `/blog/${post.slug}`;
  const shareUrl = encodeURIComponent(canonicalUrl(path));
  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <SeoHead
        title={post.meta_title || `${post.title} | MAK Blog`}
        description={post.meta_description || post.excerpt}
        path={path}
        keywords={[post.category_name, ...post.tags.map((t) => t.name), "MAK Consultancy Services blog"]}
        type="article"
        jsonLd={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: post.title, path },
          ]),
          buildArticleJsonLd(post.title, post.excerpt, post.author_name, post.published_at, path, [
            post.category_name,
            ...post.tags.map((t) => t.name),
          ]),
        ]}
      />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
        <Breadcrumbs items={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
          <article className="lg:col-span-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8860B] dark:text-[#F5C542]">
              {post.category_name}
            </span>
            <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold text-[#111827] dark:text-white leading-tight">
              {post.title}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1"><User className="h-3.5 w-3.5" /> {post.author_name} ({post.author_role})</span>
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {post.reading_time_minutes} min read</span>
            </div>

            <div
              className="mt-8 prose prose-slate dark:prose-invert max-w-none leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content_html }}
            />

            <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5">
                <Share2 className="h-4 w-4 text-[#D4A017]" /> Share Article:
              </span>
              <div className="flex gap-3 text-xs font-semibold">
                <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 hover:border-[#D4A017]">
                  LinkedIn
                </a>
                <a href={`https://twitter.com/intent/tweet?url=${shareUrl}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 hover:border-[#D4A017]">
                  X / Twitter
                </a>
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            {headings.length > 0 && (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
                <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3">Table of Contents</h2>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
                  {headings.map((h) => (
                    <li key={h}>&bull; {h}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5">
              <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3">Related Posts</h2>
              <div className="space-y-3">
                {related.map((r) => (
                  <Link key={r.slug} to={`/blog/${r.slug}`} className="block text-xs font-semibold hover:text-[#B8860B]">
                    {r.title}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
