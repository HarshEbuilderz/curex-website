import { useParams, Link } from "react-router-dom";
import { CalendarDays, Clock3, ArrowLeft, ArrowRight, BookOpen, CheckCircle2 } from "lucide-react";
import { posts } from "../data/posts";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const BlogCard = ({ post }) => (
  <Link
    to={`/blog/${post.categorySlug}/${post.slug}`}
    className="group flex gap-4 items-start p-4 rounded-xl border border-slate-200 dark:border-blue-200 hover:border-blue-300 hover:shadow-sm bg-white dark:bg-[#f0f7ff] transition-all"
  >
    <img
      src={post.image}
      alt={post.title}
      onError={(e) => {
        e.currentTarget.onerror = null;
        e.currentTarget.src = "/hero-audit-dashboard.avif";
      }}
      className="w-20 h-16 rounded-lg object-cover shrink-0"
      loading="lazy"
    />
    <div>
      <span className="text-xs font-semibold text-[#3b82f6]">{post.category}</span>
      <h4 className="mt-0.5 text-sm font-semibold text-slate-900 group-hover:text-[#2563eb] leading-snug line-clamp-2 transition-colors">
        {post.title}
      </h4>
      <span className="text-xs text-slate-500">{post.date}</span>
    </div>
  </Link>
);

const BlogPost = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
          <BookOpen size={48} className="text-[#3b82f6] mb-4" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Article not found</h1>
          <p className="text-slate-600 mb-6">We couldn&apos;t find that article. Try browsing the blog.</p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold text-sm transition-colors"
          >
            <ArrowLeft size={15} /> Back to Blog
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const related = posts
    .filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug)
    .slice(0, 3);

  const otherPosts = posts
    .filter((p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug)
    .slice(0, 3 - related.length);

  const sidebarPosts = [...related, ...otherPosts].slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* Hero image */}
      <div className="relative h-[280px] sm:h-[380px] lg:h-[440px] overflow-hidden border-b border-slate-200 dark:border-blue-200">
        <img
          src={post.image}
          alt={post.title}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "/hero-audit-dashboard.avif";
          }}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
        {/* Badge */}
        <div className="absolute right-4 top-0">
          <div className="flex flex-col items-center rounded-b-[14px] border-x border-b border-white/25 bg-gradient-to-b from-[#2563eb] via-[#3b82f6] to-[#4f46e5] px-3 pb-2.5 pt-2.5 shadow-lg">
            <span className="text-[11px] font-bold uppercase text-white/95">{post.badge}</span>
          </div>
        </div>
      </div>

      <main className="flex-1 py-10 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Article content — 2 cols */}
          <article className="lg:col-span-2">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-slate-500 mb-6">
              <Link to="/" className="hover:text-[#3b82f6] transition-colors">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-[#3b82f6] transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-[#3b82f6] font-medium truncate">{post.category}</span>
            </nav>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <CalendarDays size={13} className="text-[#3b82f6]" />
                {post.date}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
                <Clock3 size={13} className="text-[#3b82f6]" />
                {post.readTime} min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-6">
              {post.title}
            </h1>

            <p className="text-base text-slate-600 dark:text-slate-700 leading-8 mb-8 border-l-4 border-[#3b82f6] pl-5 italic">
              {post.excerpt}
            </p>

            {/* In-app Article Content */}
            <div className="space-y-6 text-slate-700 leading-8 text-base">
              <p>
                {post.excerpt} For clinics competing in local search, consistent execution across Google Business Profile, healthcare directories, and on-page local signals is what separates map-pack leaders from practices stuck on page two.
              </p>

              <div className="rounded-2xl bg-gradient-to-br from-[#f8fbff] to-[#eef5ff] border border-blue-100 dark:border-blue-200 p-6">
                <h2 className="text-lg font-bold text-slate-900 mb-3">
                  Key Takeaways for Your Clinic
                </h2>
                <ul className="space-y-2.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="text-[#3b82f6] shrink-0 mt-1" />
                    <span>Audit your primary Google Business Profile categories, hours, and service attributes quarterly so Google always sees accurate clinic data.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="text-[#3b82f6] shrink-0 mt-1" />
                    <span>Keep your Name, Address, and Phone (NAP) identical across 30+ healthcare and local directories to strengthen local trust signals.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 size={17} className="text-[#3b82f6] shrink-0 mt-1" />
                    <span>Track neighborhood-level map-pack rankings rather than relying on a single city-center rank check.</span>
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl bg-[#0f172a] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold">Want to check how your clinic ranks right now?</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Run a free local visibility scan or explore our clinic SEO tools.
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Link
                    to="/tools/local-search-preview"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold text-xs transition-colors"
                  >
                    Try Free Tool <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs transition-colors"
                  >
                    Book a Demo
                  </Link>
                </div>
              </div>
            </div>

            {/* Nav between posts */}
            <div className="mt-10 flex items-center justify-between gap-4 flex-wrap">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#3b82f6] transition-colors"
              >
                <ArrowLeft size={15} /> All articles
              </Link>
              {posts.find((p, idx) => posts[idx + 1]?.slug && p.slug === post.slug) && (
                <Link
                  to={`/blog/${posts[posts.indexOf(post) + 1]?.categorySlug}/${posts[posts.indexOf(post) + 1]?.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3b82f6] hover:text-[#2563eb] transition-colors"
                >
                  Next article <ArrowRight size={15} />
                </Link>
              )}
            </div>
          </article>

          {/* Sidebar — 1 col */}
          <aside className="space-y-6">
            {/* Free scan CTA */}
            <div className="rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] p-6 text-white text-center">
              <div className="text-sm font-bold mb-1.5">Get your free clinic score</div>
              <p className="text-xs text-blue-100 mb-4 leading-relaxed">
                See how your clinic stacks up against local competitors in under 60 seconds.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white text-[#2563eb] font-bold text-xs hover:bg-blue-50 transition-colors"
              >
                Run Free Scan <ArrowRight size={13} />
              </Link>
            </div>

            {/* Related articles */}
            {sidebarPosts.length > 0 && (
              <div>
                <h3 className="text-sm font-bold text-slate-900 mb-3">Related articles</h3>
                <div className="space-y-3">
                  {sidebarPosts.map((p) => (
                    <BlogCard key={p.slug} post={p} />
                  ))}
                </div>
              </div>
            )}

            {/* Categories */}
            <div>
              <h3 className="text-sm font-bold text-slate-900 mb-3">Browse by category</h3>
              <div className="flex flex-wrap gap-2">
                {[...new Set(posts.map((p) => p.category))].map((cat) => (
                  <Link
                    key={cat}
                    to="/blog"
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 dark:bg-blue-100 text-slate-700 hover:bg-[#3b82f6] hover:text-white transition-colors"
                  >
                    {cat}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default BlogPost;
