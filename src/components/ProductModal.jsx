import { X, ArrowRight, ExternalLink } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";

/**
 * Reusable modal to display product details.
 */
export const ProductModal = ({ open, setOpen, product }) => {
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  if (!open || !product) return null;

  const Icon = product.icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.label}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm"
      onClick={() => setOpen(false)}
    >
      <div className="flex items-center justify-center min-h-screen p-4">
        <div
          className="relative w-full max-w-4xl bg-white dark:bg-[#f0f7ff] rounded-2xl shadow-xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            type="button"
            aria-label="Close modal"
            onClick={() => setOpen(false)}
            className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/90 text-slate-700 hover:bg-white shadow cursor-pointer"
          >
            <X size={20} />
          </button>

          {/* Header */}
          <section className={`relative overflow-hidden bg-gradient-to-br ${product.gradient} py-12 sm:py-16 px-6`}>
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-wide mb-5">
                  <Icon size={13} /> {product.tagline}
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
                  {product.headline}
                </h2>
                <p className="mt-4 text-blue-100 text-sm leading-7 max-w-lg">
                  {product.subheadline}
                </p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Link
                    to="/"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg"
                  >
                    Try it free — no card <ArrowRight size={16} />
                  </Link>
                  <Link
                    to="/contact"
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-sm transition-colors"
                  >
                    Book a demo
                  </Link>
                </div>
              </div>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] border border-white/10">
                  <img src={product.image} alt={`${product.label} dashboard`} className="w-full h-auto" />
                </div>
              </div>
            </div>
          </section>

          {/* Stats strip */}
          <section className="bg-[#0f172a] py-6 px-6">
            <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
              {product.stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-2xl font-extrabold text-white">{s.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </section>

          {/* Features */}
          <section className="py-12 px-6 bg-white dark:bg-[#f0f7ff]">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">What you get</span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">Every feature you need</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {product.features.map((f) => (
                <div
                  key={f.title}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff]"
                >
                  <div className="text-2xl mb-3">{f.icon}</div>
                  <h4 className="text-sm font-bold text-slate-900 mb-1.5">{f.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-700 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* How it works */}
          <section className="py-12 px-6 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200">
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">How it works</span>
              <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">Up and running in minutes</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {product.howItWorks.map((step, i) => (
                <div key={step.step} className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white flex flex-col items-center justify-center mx-auto mb-3 shadow-lg shadow-[#3b82f6]/30">
                    <span className="text-[10px] font-bold opacity-70">Step</span>
                    <span className="text-xl font-extrabold">{i + 1}</span>
                  </div>
                  <div className="text-sm font-bold text-slate-900 mb-1">{step.step}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-700 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className={`py-12 px-6 bg-gradient-to-br ${product.gradient}`}>
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-extrabold text-white">Common questions</h3>
              </div>
              <div>
                {product.faq.map((f) => (
                  <div key={f.q} className="border-b border-white/10 py-4">
                    <div className="text-white text-sm font-semibold">{f.q}</div>
                    <p className="mt-1.5 text-white/80 text-xs leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white text-slate-900 font-bold text-sm hover:bg-blue-50 transition-colors"
                >
                  Still have questions? Talk to us <ExternalLink size={15} />
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
