import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { toolsData } from "../data/toolsData";

const Tools = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-[#2563eb] to-[#4f46e5] py-20 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-4">Our Tools</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          Free, instant tools to evaluate and improve your local clinic SEO.
        </p>
      </section>

      {/* ── TOOL GRID ── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {toolsData.map(t => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.id}
                  to={`/tools/${t.id}`}
                  className="group block p-6 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] hover:border-[#2563eb]/50 hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center mb-4`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#4f46e5] transition-colors">
                    {t.label}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">{t.tagline}</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#2563eb] group-hover:text-[#4f46e5] transition-colors">
                    Learn more <span className="transform group-hover:translate-x-1 transition" aria-hidden="true">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Tools;
