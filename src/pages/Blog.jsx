import { useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock3, ArrowLeft, ArrowRight } from "lucide-react";
import { BookOpen } from "lucide-react";
import { posts, categories } from "../data/posts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BlogCard = ({ post }) => (
  <Link
    to={`/blog/${post.categorySlug}/${post.slug}`}
    className="group block min-w-0"
  >
    <div className="flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-slate-200/80 bg-white shadow-[0_14px_34px_-28px_rgba(15,23,42,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_24px_48px_-30px_rgba(37,99,235,0.28)]">
      {/* Image */}
      <div className="relative h-[220px] shrink-0 overflow-hidden border-b border-slate-100 bg-slate-100 sm:h-[236px]">
        <img
          src={post.image}
          alt={post.title}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/hero-audit-dashboard.avif";
          }}
          className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
        />
        {/* Badge ribbon */}
        <div className="absolute right-3 top-0 z-10 sm:right-4">
          <div className="relative flex min-w-[62px] flex-col items-center rounded-b-[14px] border-x border-b border-white/25 bg-gradient-to-b from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-2.5 pb-2 pt-2 text-center shadow-[0_16px_28px_-20px_rgba(37,99,235,0.85)]">
            <span className="block text-[12px] font-bold uppercase text-white/95">
              {post.badge}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="flex min-w-0 h-full flex-col p-5">
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-3 text-xs">
            <span className="inline-flex max-w-full items-center rounded-full bg-blue-50 px-3 py-1 font-semibold text-blue-700">
              <span className="truncate">{post.category}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 shrink-0">
              <Clock3 size={14} className="text-blue-600" />
              {post.readTime} min read
            </span>
          </div>
          <h3 className="mt-4 break-words text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
            {post.title}
          </h3>
          <p className="mt-3 break-words text-sm leading-6 text-slate-600 line-clamp-3">
            {post.excerpt}
          </p>
        </div>

        {/* Footer */}
        <div className="mt-5 rounded-[18px] border border-blue-100/80 bg-gradient-to-b from-[#f8fbff] to-[#eef5ff] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.92),0_16px_34px_-30px_rgba(37,99,235,0.22)]">
          <div className="flex items-end justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-gradient-to-b from-white to-[#f8fbff] px-2.5 py-1.5 text-[12px] font-semibold text-slate-700 shadow-[0_10px_24px_-20px_rgba(15,23,42,0.24)]">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-blue-700">
                <CalendarDays size={12} />
              </span>
              <span className="whitespace-nowrap">
                <span className="text-slate-500">Published </span>
                <span className="text-slate-900">{post.date}</span>
              </span>
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue-700">
              Read article <ArrowRight size={16} />
            </span>
          </div>
        </div>
      </div>
    </div>
  </Link>
);

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const filtered = activeCategory
    ? posts.filter((p) => p.categorySlug === activeCategory)
    : posts;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.12),transparent_55%),linear-gradient(180deg,#f8fbff_0%,#f4f7fc_48%,#f7f9fd_100%)]" />
          <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[rgba(59,130,246,0.10)] blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute -left-24 top-48 h-72 w-72 rounded-full bg-[rgba(99,102,241,0.08)] blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 text-center sm:px-6 sm:pb-20 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-24">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="mx-auto flex max-w-full items-center justify-center gap-1.5 text-xs font-medium sm:text-sm">
              <li className="shrink-0">
                <Link to="/" className="text-black hover:text-[#3b82f6] transition-colors">Home</Link>
              </li>
              <li className="shrink-0 text-gray-400">/</li>
              <li className="font-semibold text-[#3b82f6]">Blog</li>
            </ol>
          </nav>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide text-[#3b82f6] shadow-sm backdrop-blur">
            <BookOpen size={14} />
            Clinic SEO Blog
          </div>
          <h1 className="mb-6 text-balance text-[34px] font-bold leading-tight tracking-tight text-slate-900 sm:text-[42px] lg:text-[50px]">
            Clinic SEO &amp;{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
              Marketing Guides
            </span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-lg sm:leading-8">
            Strategic playbooks for clinic owners and marketers to improve local
            rankings, win map pack visibility, and build review momentum.
          </p>
        </div>
      </section>

      {/* Main */}
      <main className="flex-1 px-4 pb-16 pt-8 sm:pt-10">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = activeCategory === cat.slug;
              return (
                <button
                  key={cat.label}
                  type="button"
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${active
                      ? "bg-[#3b82f6] text-white"
                      : "bg-slate-100 dark:bg-blue-100 text-slate-700 hover:bg-slate-200 dark:hover:bg-blue-200"
                    }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Post grid */}
          {filtered.length === 0 ? (
            <div className="py-20 text-center text-slate-500">No articles in this category yet.</div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
          )}

          <div className="pt-6 text-center">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#3b82f6] transition-colors"
            >
              <ArrowLeft size={15} />
              Back to Home
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Blog;
