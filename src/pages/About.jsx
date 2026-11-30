import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ShieldCheck, BarChart3, Users, Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const timeline = [
  {
    year: "2012",
    title: "Started as a freelancer",
    desc: "Website design and development work created the first real understanding of how local businesses, including clinics, actually buy digital services.",
  },
  {
    year: "2014",
    title: "Built eBuilderz Infotech",
    desc: "The work expanded into a full agency so clients could get more than web delivery — they could also get marketing support and long-term growth help.",
  },
  {
    year: "2018+",
    title: "Worked deeper with clinics and doctors",
    desc: "Healthcare clients made the gap obvious: websites were not the bottleneck anymore. Local visibility, listings accuracy, GBP performance, and patient acquisition were.",
  },
  {
    year: "2022",
    title: "Founded Curex Marketing",
    desc: "Curex was launched to make local SEO and visibility growth easier for clinics through a tighter mix of software, audits, tools, and done-for-you support.",
  },
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Clear visibility into what Google sees",
    desc: "We turn audits, citations, reviews, rankings, and on-site signals into action points your clinic can actually use.",
  },
  {
    icon: BarChart3,
    title: "Marketing built around patient acquisition",
    desc: "Every recommendation is tied back to discoverability, trust, conversion, and the channels that influence local patient demand.",
  },
  {
    icon: Users,
    title: "Execution support when you need it",
    desc: "If your clinic wants more than insights, our team and tools can step in to handle fixes, optimization, monitoring, and ongoing growth strategy.",
  },
];

const About = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e3a8a] to-[#2563eb] py-20 sm:py-28 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <nav className="flex items-center gap-2 text-xs text-blue-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <span className="text-white font-medium">About</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wide mb-5">
              <Sparkles size={13} /> About Curex Marketing
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              Local SEO intelligence built for clinics
            </h1>
            <p className="mt-5 text-blue-100 text-base leading-8 max-w-lg">
              We help medical and aesthetic clinics win in local search with a combination of expert-led strategy, practical software, and a clearer view of what actually drives visibility, trust, and patient acquisition on Google.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg"
              >
                Start with a free scan <ArrowRight size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
              >
                Talk to our team
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-white/10">
              <img
                src="/hero-audit-dashboard.avif"
                alt="Curex Marketing local SEO platform dashboard"
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why we built Curex */}
      <section className="py-20 px-4 bg-white dark:bg-[#f0f7ff]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">
              Founder-Led Perspective
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Why we built Curex Marketing
            </h2>
            <p className="mt-5 text-slate-600 dark:text-slate-700 leading-7">
              Curex did not start as a random SEO brand. It grew out of years of real client work, especially with clinics that needed more than websites and broad marketing promises.
            </p>
            <p className="mt-4 text-slate-600 dark:text-slate-700 leading-7">
              In 2012, the journey started with freelance website design and development work. As more doctors and clinics came in, one pattern became obvious: a polished website by itself was not enough. Healthcare businesses needed help getting found locally, showing up correctly across Google and listings, and turning online visibility into patient growth.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Built for clinics, med spas, and healthcare practices",
                "Rooted in real healthcare client work, not generic niche branding",
                "Software plus services instead of generic SEO dashboards",
                "A clear bridge from audit to execution",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                  <CheckCircle2 size={16} className="text-[#2563eb] shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-blue-200 shadow-lg bg-white">
            <img
              src="/example-report-preview.avif"
              alt="Curex clinic audit report preview"
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">Our Journey</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              How the company evolved into a clinic-focused platform
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {timeline.map((item) => (
              <div
                key={item.year}
                className="p-6 rounded-2xl bg-white border border-slate-200 dark:border-blue-200 shadow-sm"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-blue-50 text-[#2563eb] text-xs font-extrabold mb-3">
                  {item.year}
                </span>
                <h3 className="text-base font-bold text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="py-20 px-4 bg-white dark:bg-[#f0f7ff]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">Our Approach</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">
              How we approach every clinic partnership
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="p-7 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white hover:border-[#3b82f6]/50 hover:shadow-lg transition-all"
                >
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
