import { Link } from "react-router-dom";
import {
  Check, Zap, Building2, Globe2, ArrowRight, Star, ChevronDown, ShieldCheck, MapPin, Wrench, Activity,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState } from "react";

const softwarePlans = [
  {
    name: "GBP Management Software",
    price: "$29",
    period: "/mo per location",
    badge: "Most Popular",
    description: "For teams that need centralized profile control, change monitoring, and bulk GBP management.",
    cta: "Explore GBP Software",
    ctaHref: "/software/gbp-management",
    icon: MapPin,
    features: [
      "Monitor and review profile changes",
      "Manage multiple locations from one dashboard",
      "Real-time unauthorized edit alerts",
      "Google Posts scheduling & review monitoring",
      "Best for clinics, agencies, and multi-location brands",
    ],
  },
  {
    name: "Local Ranking Grids",
    price: "$39",
    period: "/mo",
    badge: null,
    description: "For businesses and agencies that need visual local ranking coverage across neighborhoods and service areas.",
    cta: "Explore Rank Tracker",
    ctaHref: "/software/rank-tracker",
    icon: Building2,
    features: [
      "Geo-grid visibility reporting across 50+ points",
      "Competitor benchmarking side-by-side",
      "Weekly automated ranking snapshots",
      "PDF & CSV exports for teams and stakeholders",
      "Useful for clinics, local brands, and agencies",
    ],
  },
  {
    name: "Citation Tracker & AI Chatbot",
    price: "$49",
    period: "/mo",
    badge: "Automation",
    description: "Keep clinic citations accurate after they go live and capture after-hours patient inquiries 24/7.",
    cta: "Explore Tools",
    ctaHref: "/software/citation-monitor",
    icon: Zap,
    features: [
      "Monitor 30+ healthcare & local directories",
      "NAP consistency & duplicate alerts",
      "24/7 AI chatbot lead capture",
      "HIPAA-conscious inquiry routing",
      "7-day free trial available",
    ],
  },
];

const servicePlans = [
  {
    name: "Medical SEO Services",
    price: "$1,199",
    period: "/month",
    badge: "Full Execution",
    description: "Fully managed medical SEO built to grow patient demand — GBP optimization, citations, on-page SEO, and reporting.",
    cta: "View Medical SEO",
    ctaHref: "/services/medical-local-seo",
    icon: ShieldCheck,
    features: [
      "Complete local SEO & competitor audit",
      "Google Business Profile overhaul & management",
      "Specialty keyword & location page SEO",
      "Healthcare citation building & cleanup",
      "Transparent monthly performance reporting",
    ],
  },
  {
    name: "Citation Builder",
    price: "From $2",
    period: "/site (one-time)",
    badge: "Zero Recurring Fees",
    description: "Manually-built local citations with zero recurring fees. 50, 100, and 200-action packages available.",
    cta: "View Citation Builder",
    ctaHref: "/services/citation-builder",
    icon: Globe2,
    features: [
      "50, 100, or 200 manual citation submissions",
      "Existing accurate listings documented separately",
      "NAP corrections & duplicate suppression",
      "30+ healthcare & niche directories",
      "Full before-and-after report with live URLs",
    ],
  },
  {
    name: "Medical Website Design",
    price: "Custom",
    period: "project scope",
    badge: "Next.js & SEO",
    description: "Custom medical websites built on Next.js, Payload CMS, and Vercel for trust, speed, and patient inquiries.",
    cta: "View Website Design",
    ctaHref: "/services/medical-website-design",
    icon: Activity,
    features: [
      "Custom clinic design — never a generic template",
      "Mobile-first & Core Web Vitals optimized",
      "Local SEO schema & service/location pages",
      "HIPAA-aware appointment & contact flows",
      "3–4 week delivery timeline",
    ],
  },
  {
    name: "GBP Reinstatement Service",
    price: "No Fix",
    period: "No Payment",
    badge: "Recovery",
    description: "Suspended Google Business Profile? We diagnose the suspension, build your evidence package, and handle the appeal.",
    cta: "Recover Your Profile",
    ctaHref: "/services/gbp-reinstatement",
    icon: Wrench,
    features: [
      "Suspension analysis & guideline review",
      "Full evidence package & appeal letter",
      "Direct Google reinstatement submission",
      "Video verification walkthrough support",
      "92% first-attempt success rate",
    ],
  },
];

const faqs = [
  {
    q: "Do I need to buy a giant bundle?",
    a: "No. Curex is not one giant bundle. We offer software for teams that want tools, and services for businesses that want execution, so you can choose based on the exact problem you need to solve.",
  },
  {
    q: "Is the free scan really free?",
    a: "Yes — no credit card required. Enter your clinic name, get your Local SEO Score, and see where you stand against local competitors in under 60 seconds.",
  },
  {
    q: "How does recurring vs. one-time pricing work?",
    a: "Software is billed monthly as software. Services are priced as one-time projects (like Citation Builder from $2/site) or managed monthly retainers (like Medical SEO at $1,199/mo).",
  },
  {
    q: "Do you support multi-location clinics and agencies?",
    a: "Yes. Our GBP Management Software and Local Ranking Grids are built for single clinics, multi-location groups, and agencies managing multiple clients.",
  },
  {
    q: "What currency are prices shown in?",
    a: "All prices are shown in USD and exclude applicable taxes or third-party publisher fees where noted.",
  },
];

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-200 dark:border-blue-200">
      <button
        type="button"
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between py-5 text-left gap-4 cursor-pointer"
      >
        <span className="text-base font-semibold text-slate-900">{faq.q}</span>
        <ChevronDown
          size={18}
          className={`shrink-0 text-[#3b82f6] transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <p className="pb-5 text-sm leading-7 text-slate-600 dark:text-slate-700">
          {faq.a}
        </p>
      )}
    </div>
  );
};

const Pricing = () => (
  <div className="min-h-screen flex flex-col bg-white dark:bg-[#f0f7ff]">
    <Navbar />

    {/* Hero */}
    <section className="relative overflow-hidden py-16 sm:py-24 text-center px-4">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.1),transparent_60%)]" />
      <div className="relative max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#3b82f6]/30 bg-[#eff6ff] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide text-[#2563eb]">
          Pricing
        </span>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          Software and services{" "}
          <span className="bg-gradient-to-r from-[#2563eb] to-[#3b82f6] bg-clip-text text-transparent">
            priced for the way you actually buy
          </span>
        </h1>
        <p className="mt-5 text-lg text-slate-600 dark:text-slate-700 leading-8">
          Curex is not one giant bundle. Choose software for visibility, control, and conversion — or done-for-you services when you want execution.
        </p>
      </div>
    </section>

    {/* Software Pricing */}
    <section className="px-4 pb-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">Software</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Software for visibility, control, and conversion
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {softwarePlans.map((plan) => {
            const Icon = plan.icon;
            const isPopular = plan.badge === "Most Popular";
            return (
              <div
                key={plan.name}
                className={`relative rounded-2xl border-2 ${
                  isPopular ? "border-[#3b82f6] shadow-[0_0_0_4px_rgba(59,130,246,0.12)]" : "border-slate-200"
                } bg-white dark:bg-[#f0f7ff] p-7 flex flex-col shadow-sm`}
              >
                {plan.badge && (
                  <div
                    className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold ${
                      isPopular ? "bg-[#3b82f6] text-white" : "bg-slate-900 text-white"
                    }`}
                  >
                    {plan.badge}
                  </div>
                )}

                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="text-lg font-bold text-slate-900">{plan.name}</span>
                </div>

                <div className="mb-4">
                  <span className="text-3xl font-extrabold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 text-sm ml-1">{plan.period}</span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-700 leading-relaxed mb-6">
                  {plan.description}
                </p>

                <Link
                  to={plan.ctaHref}
                  className={`w-full py-3 rounded-xl text-sm font-semibold text-center transition-colors inline-flex items-center justify-center gap-2 mb-7 ${
                    isPopular
                      ? "bg-[#3b82f6] hover:bg-[#2563eb] text-white shadow-sm shadow-[#3b82f6]/30"
                      : "bg-slate-100 dark:bg-blue-100 hover:bg-slate-200 dark:hover:bg-blue-200 text-slate-900"
                  }`}
                >
                  {plan.cta} <ArrowRight size={15} />
                </Link>

                <ul className="space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm">
                      <Check size={16} className="text-[#3b82f6] shrink-0 mt-0.5" />
                      <span className="text-slate-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* Services Pricing */}
    <section className="px-4 py-16 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">Services</span>
          <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
            Services for businesses that want execution, not just tools
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicePlans.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.name}
                className="relative rounded-2xl border border-slate-200 dark:border-blue-200 bg-white p-6 flex flex-col shadow-sm hover:border-[#3b82f6]/50 hover:shadow-md transition-all"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563eb] flex items-center justify-center">
                    <Icon size={18} />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#2563eb] text-[11px] font-bold">
                    {svc.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{svc.name}</h3>
                <div className="mt-2 mb-3">
                  <span className="text-2xl font-extrabold text-slate-900">{svc.price}</span>
                  <span className="text-xs text-slate-500 ml-1">{svc.period}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-5">{svc.description}</p>
                <ul className="space-y-2 mb-6 flex-1">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check size={14} className="text-[#3b82f6] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={svc.ctaHref}
                  className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-[#3b82f6] hover:text-white text-slate-900 text-xs font-semibold text-center transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  {svc.cta} <ArrowRight size={13} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="py-16 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#3b82f6]">FAQ</span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Curex pricing questions</h2>
        </div>
        <div>
          {faqs.map((faq) => (
            <FAQItem key={faq.q} faq={faq} />
          ))}
        </div>
      </div>
    </section>

    {/* CTA Banner */}
    <section className="mx-4 mb-16 rounded-2xl bg-gradient-to-br from-[#2563eb] to-[#3b82f6] p-10 text-center text-white max-w-5xl lg:mx-auto">
      <div className="flex justify-center mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={18} className="fill-yellow-300 text-yellow-300" />
        ))}
      </div>
      <h2 className="text-3xl font-extrabold">Need a clearer recommendation?</h2>
      <p className="mt-3 text-blue-100 max-w-xl mx-auto">
        Start with a free clinic scan or talk to our team for a custom recommendation.
      </p>
      <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-[#2563eb] font-bold text-sm hover:bg-blue-50 transition-colors shadow-lg"
        >
          Run Free Scan <ArrowRight size={16} />
        </Link>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </section>

    <Footer />
  </div>
);

export default Pricing;
