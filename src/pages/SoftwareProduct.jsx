import { useParams, Link } from "react-router-dom";
import { ArrowRight, ArrowLeft, ChevronDown, ExternalLink } from "lucide-react";
import { useState } from "react";
import { softwareProducts } from "../data/softwareData";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductModal from "../components/ProductModal";

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button type="button" onClick={() => setOpen(p => !p)}
        className="w-full flex justify-between items-center py-5 text-left gap-4 cursor-pointer">
        <span className="text-base font-semibold text-white">{faq.q}</span>
        <ChevronDown size={18} className={`shrink-0 text-blue-300 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="pb-5 text-sm leading-7 text-blue-100">{faq.a}</p>}
    </div>
  );
};

const SoftwareProduct = () => {
  const { productId } = useParams();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const product = softwareProducts.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
        <Navbar />
        <main className="flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Product not found</h1>
          <Link to="/software" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3b82f6] text-white font-semibold text-sm">
            <ArrowLeft size={15} /> All Software
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const Icon = product.icon;
  const others = softwareProducts.filter(p => p.id !== product.id);

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* ── DARK HERO ── */}
      <section className={`relative overflow-hidden bg-gradient-to-br ${product.gradient} py-20 sm:py-28 px-4`}>
        {/* mesh blobs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-72 h-72 rounded-full bg-white/5 blur-2xl" />
        </div>
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left text */}
          <div>
            <nav className="flex items-center gap-2 text-xs text-blue-300 mb-6">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <span>/</span>
              <Link to="/software" className="hover:text-white transition-colors">Software</Link>
              <span>/</span>
              <span className="text-white font-medium">{product.label}</span>
            </nav>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wide mb-5">
              <Icon size={13} /> {product.tagline}
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight">
              {product.headline}
            </h1>
            <p className="mt-5 text-blue-100 text-base leading-8 max-w-lg">
              {product.subheadline}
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
          {/* Right: dashboard screenshot */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-white/10">
              <img src={product.image} alt={`${product.label} dashboard`} className="w-full h-auto" />
            </div>
            {/* floating stat badge */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl px-5 py-3.5 border border-slate-100">
              <div className="text-2xl font-extrabold text-slate-900">{product.stats[0].value}</div>
              <div className="text-xs text-slate-500 mt-0.5">{product.stats[0].label}</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <section className="bg-[#0f172a] py-8 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {product.stats.map(s => (
            <div key={s.label} className="text-center">
              <div className="text-3xl font-extrabold text-white">{s.value}</div>
              <div className="text-xs text-slate-400 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="py-20 px-4 bg-white dark:bg-[#f0f7ff]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">What you get</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Every feature you need</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.features.map(f => (
              <div key={f.title} className="group p-6 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] hover:border-[#3b82f6]/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-200">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-base font-bold text-slate-900 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-700 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-4 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">How it works</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-slate-900">Up and running in minutes</h2>
          </div>
          <div className="relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#3b82f6] to-[#2563eb]" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {product.howItWorks.map((step, i) => (
                <div key={step.step} className="text-center relative">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white flex flex-col items-center justify-center mx-auto mb-4 shadow-lg shadow-[#3b82f6]/30 relative z-10">
                    <span className="text-xs font-bold opacity-70">Step</span>
                    <span className="text-2xl font-extrabold">{i + 1}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mb-1">{step.step}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-700 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className={`py-20 px-4 bg-gradient-to-br ${product.gradient}`}>
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white">Common questions</h2>
          </div>
          <div>
            {product.faq.map(f => <FAQItem key={f.q} faq={f} />)}
          </div>
          <div className="mt-10 text-center">
            <Link to="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors">
              Still have questions? Talk to us <ExternalLink size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── OTHER PRODUCTS ── */}
      <section className="py-16 px-4 bg-white dark:bg-[#f0f7ff]">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Also in the platform</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {others.map(p => {
              const Ico = p.icon;
              return (
                <button key={p.id} type="button" onClick={() => { setModalProduct(p); setModalOpen(true); }}
                  className="text-left p-5 rounded-2xl border border-slate-200 dark:border-blue-200 hover:border-[#3b82f6]/50 hover:shadow-md bg-white dark:bg-[#f0f7ff] transition-all group cursor-pointer">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${p.gradient} text-white flex items-center justify-center mb-3`}>
                    <Ico size={18} />
                  </div>
                  <div className="text-sm font-bold text-slate-900 group-hover:text-[#2563eb] transition-colors">{p.label}</div>
                  <div className="text-xs text-slate-500 mt-1">{p.tagline}</div>
                  <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#3b82f6]">
                    Learn more <ArrowRight size={12} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="mx-4 mb-16 rounded-2xl bg-[#0f172a] p-10 text-center max-w-5xl lg:mx-auto">
        <h2 className="text-3xl font-extrabold text-white">Ready to get started?</h2>
        <p className="mt-3 text-slate-400 max-w-lg mx-auto text-sm">
          Start with a free clinic scan. See your score in 60 seconds — no credit card required.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <Link to="/" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-bold text-sm transition-colors shadow-sm">
            Run Free Scan <ArrowRight size={16} />
          </Link>
          <Link to="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-white/10 text-white font-semibold text-sm hover:bg-white/5 transition-colors">
            See Pricing
          </Link>
        </div>
      </section>

      {/* Product Modal */}
      {modalOpen && modalProduct && (
        <ProductModal open={modalOpen} setOpen={setModalOpen} product={modalProduct} />
      )}

      <Footer />
    </div>
  );
};

export default SoftwareProduct;
