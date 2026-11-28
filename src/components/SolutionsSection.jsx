import {
  MapPin,
  TrendingUp,
  Layers,
  MessageSquareHeart,
  ArrowRight,
} from "lucide-react";

const solutions = [
  {
    title: "Control GBP and listing accuracy",
    description:
      "Monitor profile changes, fix listing issues, and protect the business information patients rely on.",
    cta: "Explore GBP management",
    icon: MapPin,
    image: "/gbp-management-dashboard.avif",
    href: "#how-it-works",
  },
  {
    title: "Improve local rankings",
    description:
      "Turn the audit into action with ranking insights, map visibility tools, and medical SEO strategy.",
    cta: "See ranking tools",
    icon: TrendingUp,
    image: "/ranking-intelligence-dashboard.avif",
    href: "#signals",
  },
  {
    title: "Clean up and expand listings",
    description:
      "Strengthen citation coverage, improve consistency, and build a healthier local presence across key directories.",
    cta: "See listing solutions",
    icon: Layers,
    image: "/citation-monitoring-dashboard.avif",
    href: "#signals",
  },
  {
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
    <section id="solutions" className="py-16 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#e0efff]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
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

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {solutions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="group rounded-2xl bg-[#f8fafc] dark:bg-[#eff6ff] border border-slate-200 dark:border-blue-200/90 p-6 shadow-sm hover:shadow-lg hover:border-[#3b82f6]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0 group-hover:bg-[#3b82f6] group-hover:text-white transition-colors">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-700 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="mt-5 rounded-xl overflow-hidden border border-slate-200/80 dark:border-blue-200 bg-white">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-48 object-cover object-top"
                      loading="lazy"
                    />
                  </div>
                </div>

                <a
                  href={item.href}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] dark:text-[#60a5fa] hover:gap-2.5 transition-all"
                >
                  {item.cta}
                  <ArrowRight size={15} />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SolutionsSection;
