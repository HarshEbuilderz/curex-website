import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, Clock, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const contactInfo = [
  { icon: Mail, label: "Email", value: "support@curexmarketing.com", href: "mailto:support@curexmarketing.com" },
  { icon: Phone, label: "Phone", value: "+1 (888) 555-0199", href: "tel:+18885550199" },
  { icon: Clock, label: "Support Hours", value: "Mon–Fri, 9 AM – 6 PM EST", href: null },
  { icon: MapPin, label: "Headquarters", value: "United States", href: null },
];

const Contact = () => {
  const [form, setForm] = useState({ name: "", clinic: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden py-14 sm:py-20 px-4 text-center bg-[#f8fafc] dark:bg-[#eff6ff] border-b border-slate-200/60 dark:border-blue-200/60">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.1),transparent_60%)]" />
        <div className="relative max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/30 bg-[#eff6ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#2563eb]">
            Contact Us
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
            Let&apos;s{" "}
            <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
              talk growth
            </span>
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-700 leading-8">
            Whether you have a quick question or want a full walkthrough — we&apos;re here.
          </p>
        </div>
      </section>

      {/* Main */}
      <main className="flex-1 py-14 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Left: Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Get in touch</h2>
              <p className="text-sm text-slate-600 dark:text-slate-700 leading-relaxed">
                Fill out the form and our team will get back to you within one business day.
                For urgent issues, email us directly.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 p-4 rounded-xl bg-[#f8fafc] dark:bg-blue-50 border border-slate-200 dark:border-blue-200">
                  <div className="w-9 h-9 rounded-lg bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-medium">{label}</div>
                    {href ? (
                      <a href={href} className="text-sm font-semibold text-slate-900 hover:text-[#3b82f6] transition-colors">
                        {value}
                      </a>
                    ) : (
                      <div className="text-sm font-semibold text-slate-900">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 rounded-xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] text-white">
              <div className="text-sm font-bold mb-1">Not sure where to start?</div>
              <p className="text-xs text-blue-100 mb-4 leading-relaxed">
                Run a free scan first — it takes 60 seconds and shows exactly what to fix.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-white/15 hover:bg-white/25 px-3.5 py-2 rounded-lg transition-colors"
              >
                Run Free Scan <ArrowRight size={13} />
              </Link>
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            {sent ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20 rounded-2xl border border-green-200 bg-green-50">
                <CheckCircle2 size={56} className="text-green-500 mb-4" />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Message sent!</h3>
                <p className="text-sm text-slate-600 max-w-xs">
                  We&apos;ll get back to you within one business day. Check your inbox for a confirmation.
                </p>
                <button
                  type="button"
                  onClick={() => { setSent(false); setForm({ name: "", clinic: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="mt-6 text-sm text-[#3b82f6] hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] p-8 shadow-sm space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { name: "name", label: "Your Name", placeholder: "Dr. Jane Smith", required: true },
                    { name: "clinic", label: "Clinic / Practice Name", placeholder: "Wellness Clinic", required: true },
                    { name: "email", label: "Email Address", placeholder: "jane@yourclinic.com", required: true, type: "email" },
                    { name: "phone", label: "Phone Number", placeholder: "+1 (555) 000-0000", required: false, type: "tel" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        {field.label} {field.required && <span className="text-red-500">*</span>}
                      </label>
                      <input
                        type={field.type || "text"}
                        name={field.name}
                        value={form[field.name]}
                        onChange={handleChange}
                        required={field.required}
                        placeholder={field.placeholder}
                        className="w-full rounded-lg border border-slate-200 dark:border-blue-200 bg-[#f8fafc] dark:bg-blue-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/40 focus:border-[#3b82f6] transition"
                      />
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    required
                    className="w-full rounded-lg border border-slate-200 dark:border-blue-200 bg-[#f8fafc] dark:bg-blue-50 px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/40 focus:border-[#3b82f6] transition"
                  >
                    <option value="">Select a topic…</option>
                    <option>Pricing & Plans</option>
                    <option>Local SEO Software Demo</option>
                    <option>Listings & SEO Services</option>
                    <option>GBP Reinstatement Help</option>
                    <option>Technical Support</option>
                    <option>Agency / Partnership</option>
                    <option>Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us about your clinic, your goals, and how we can help…"
                    className="w-full rounded-lg border border-slate-200 dark:border-blue-200 bg-[#f8fafc] dark:bg-blue-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#3b82f6]/40 focus:border-[#3b82f6] transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold text-sm transition-colors shadow-sm shadow-[#3b82f6]/30 disabled:opacity-60 cursor-pointer disabled:cursor-not-allowed"
                >
                  {loading ? "Sending…" : (<><Send size={16} /> Send Message</>)}
                </button>

                <p className="text-xs text-slate-400 text-center">
                  We respect your privacy. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
