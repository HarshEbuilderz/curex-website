import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { servicesData } from "../data/servicesData";

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />
      {/* ── HERO ── */}
      <section className="bg-gradient-to-br from-[#7c3aed] to-[#4c1d95] py-20 px-4 text-center">
        <h1 className="text-4xl font-extrabold text-white mb-4">Our Services</h1>
        <p className="text-lg text-white/80 max-w-2xl mx-auto">
          Professional medical SEO, website design, citation building, and GBP reinstatement services.
        </p>
      </section>

      {/* ── SERVICE GRID ── */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesData.map(s => {
              const Icon = s.icon;
              return (
                <Link
                  key={s.id}
                  to={`/services/${s.id}`}
                  className="group block p-6 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] hover:border-[#7c3aed]/50 hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.gradient} flex items-center justify-center mb-4`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 group-hover:text-[#4c1d95] transition-colors">
                    {s.label}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">{s.tagline}</p>
                  <div className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#7c3aed] group-hover:text-[#4c1d95] transition-colors">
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

export default Services;
