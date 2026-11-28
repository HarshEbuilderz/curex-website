import { Search, Gauge, MailCheck, ListChecks, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Search Your Clinic",
    description:
      "Type your clinic name - we auto-detect it from Google.",
    icon: Search,
  },
  {
    number: "2",
    title: "See Your Quick Score",
    description:
      "Instant visibility score from your Google presence.",
    icon: Gauge,
  },
  {
    number: "3",
    title: "Unlock Full Report",
    description:
      "Enter your email - we run the deep scan and send the full report.",
    icon: MailCheck,
  },
  {
    number: "4",
    title: "Get the Action Plan",
    description:
      "Receive a prioritized roadmap with the right next steps, tools, and services.",
    icon: ListChecks,
  },
];

const HowItWorksSection = () => {
  return (
    <section
      id="how-it-works"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">
            SIMPLE PROCESS
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            How It Works
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-700">
            Simple, fast, and fully automated
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="rounded-2xl bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 p-6 flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#3b82f6]/10 dark:bg-blue-100 text-[#2563eb] text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-700 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <a
            href="#solutions"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold transition-colors shadow-sm shadow-[#3b82f6]/25"
          >
            Learn more about our SEO services
            <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
