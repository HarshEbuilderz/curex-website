import {
  MapPin,
  TrendingUp,
  Layers,
  MessageSquareHeart,
  ArrowRight,
} from "lucide-react";

const solutions = [
  {
    step: "01",
    title: "Control GBP and listing accuracy",
    description:
      "Monitor profile changes, fix listing issues, and protect the business information patients rely on.",
    cta: "Explore GBP management",
    icon: MapPin,
    image: "/gbp-management-dashboard.avif",
    href: "#how-it-works",
  },
  {
    step: "02",
    title: "Improve local rankings",
    description:
      "Turn the audit into action with ranking insights, map visibility tools, and medical SEO strategy.",
    cta: "See ranking tools",
    icon: TrendingUp,
    image: "/ranking-intelligence-dashboard.avif",
    href: "#signals",
  },
  {
    step: "03",
    title: "Clean up and expand listings",
    description:
      "Strengthen citation coverage, improve consistency, and build a healthier local presence across key directories.",
    cta: "See listing solutions",
    icon: Layers,
    image: "/citation-monitoring-dashboard.avif",
    href: "#signals",
  },
  {
    step: "04",
    title: "Convert more visitors into patients",
    description:
      "Use automation to capture leads, answer questions, and turn traffic you already paid for into booked appointments.",
    cta: "See automation options",
    icon: MessageSquareHeart,
    image: "/ai-chatbot-dashboard.avif",
    href: "#sample-report",
  },
];

const SolutionsSection = () => {
  return (
    <section
      id="solutions"
      className="py-16 sm:py-24 px-4 sm:px-6 bg-white dark:bg-[#e0efff]"
    >
      <div className="max-w-5xl mx-auto">
        <div className="max-w-2xl mb-12 sm:mb-16">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">
            WHAT HAPPENS NEXT
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            The free scan shows the gaps. Curex helps you fix them.
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-700 leading-relaxed">
            Your homepage scanner is the entry point. The broader platform helps
            clinics improve visibility, control listings, optimize Google
            Business Profiles, and turn more local traffic into patient
            inquiries.
          </p>
        </div>

        {/* Sticky Full-Overlap Stacking Cards Container */}
        <div className="relative space-y-10 pb-6">
          {solutions.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                style={{
                  zIndex: 10 + index,
                }}
                className="sticky top-[84px] rounded-3xl bg-[#f8fafc] dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 p-6 sm:p-8 lg:p-10 min-h-[380px] lg:h-[400px] flex items-center shadow-2xl shadow-slate-900/[0.08] transition-transform duration-300 ease-out"
              >
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                  {/* Left: Text & CTA */}
                  <div className="lg:col-span-5 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <div className="w-11 h-11 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0">
                          <Icon size={21} />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#3b82f6] bg-[#eff6ff] dark:bg-blue-100 px-3 py-1 rounded-full">
                          {item.step} / 04
                        </span>
                      </div>

                      <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-slate-900">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-700 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <a
                      href={item.href}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:gap-2.5 transition-all"
                    >
                      {item.cta}
                      <ArrowRight size={15} />
                    </a>
                  </div>

                  {/* Right: Dashboard Preview */}
                  <div className="lg:col-span-7">
                    <div className="rounded-2xl overflow-hidden border border-slate-200/90 dark:border-blue-200 bg-white shadow-sm">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-56 sm:h-64 lg:h-72 object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
