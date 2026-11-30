import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, ExternalLink, ChevronDown } from "lucide-react";
import { useState } from "react";
import { servicesData } from "../data/servicesData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button
        type="button"
        onClick={() => setOpen(p => !p)}
        className="w-full flex justify-between items-center py-5 text-left gap-4 cursor-pointer"
      >
        <span className="text-base font-semibold text-white">{faq.q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-blue-300 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <p className="pb-5 text-sm leading-7 text-blue-100">{faq.a}</p>}
    </div>
  );
};

const ServiceDetail = () => {
  const { serviceId } = useParams();
  const service = servicesData.find(s => s.id === serviceId);

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Service not found</h1>
          <Link to="/services" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3b82f6] text-white font-semibold text-sm">
            <ArrowLeft size={15} /> All Services
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* Hero */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${service.gradient} py-20 sm:py-28 px-4`}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div>
            <nav className="flex items-center gap-2 text-xs text-blue-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/services" className="hover:text-white transition-colors">Services</Link>
              <span>/</span>
              <span className="text-white font-medium">{service.label}</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wide mb-5">
              <Icon size={13} /> {service.tagline}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {service.headline}
            </h1>
            <p className="mt-5 text-blue-100 text-base leading-8 max-w-lg">
              {service.subheadline}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg">
                Try it free — no card <ArrowRight size={16} />
              </Link>
              <Link to="/contact" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors">
                Book a demo
              </Link>
            </div>
          </div>
          {/* Right image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-white/10">
              <img src={service.image} alt={`${service.label} illustration`} className="w-full h-auto" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="bg-[#0f172a] py-8 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {service.stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-white">{s.value}</div>
              <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-4 bg-white dark:bg-[#f0f7ff]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">What you get</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Every feature you need</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.deliverables.map(d => (
              <div key={d.title} className="group p-6 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] hover:border-[#3b82f6]/50 hover:shadow-lg transition-all">
                <h3 className="text-base font-bold text-slate-900 mb-2">{d.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-700 leading-relaxed">{d.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">How it works</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Up and running in minutes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {service.process.map((step, i) => (
              <div key={step.phase} className="text-center relative">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white flex flex-col items-center justify-center mx-auto mb-4 shadow-lg shadow-[#3b82f6]/30">
                  <span className="text-xs font-bold opacity-70">{step.phase}</span>
                  <span className="text-2xl font-extrabold">{i + 1}</span>
                </div>
                <div className="text-sm font-bold text-slate-900 mb-1">{step.title}</div>
                <p className="text-xs text-slate-600 dark:text-slate-700 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={`py-20 px-4 bg-gradient-to-br ${service.gradient}`}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white">Common questions</h2>
          </div>
          <div>
            {service.faq.map(f => (
              <FAQItem key={f.q} faq={f} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors">
              Still have questions? Talk to us <ExternalLink size={15} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServiceDetail;
