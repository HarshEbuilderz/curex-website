import {
  BookMarked,
  Star,
  Users,
  Code2,
  Building2,
  Eye,
} from "lucide-react";

const signals = [
  {
    title: "Local Citations",
    description: "Check presence across 30+ key directories",
    icon: BookMarked,
  },
  {
    title: "Reviews & Ratings",
    description: "Analyze reputation vs local competitors",
    icon: Star,
  },
  {
    title: "Competitor Analysis",
    description: "See who's outranking you and why",
    icon: Users,
  },
  {
    title: "Website SEO Signals",
    description: "Schema, mobile, HTTPS, and more",
    icon: Code2,
  },
  {
    title: "Google Business Profile",
    description: "Completeness score and optimization gaps",
    icon: Building2,
  },
  {
    title: "Ranking Visibility",
    description: "Your local search visibility position",
    icon: Eye,
  },
];

const SignalsSection = () => {
  return (
    <section id="signals" className="py-16 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#e0efff]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">
            SEO SIGNALS
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            What We Analyze
          </h2>
          <p className="mt-2.5 text-base text-slate-600 dark:text-slate-700">
            A 6-point Local SEO health check built for medical and aesthetic
            clinics
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {signals.map((signal) => {
            const Icon = signal.icon;
            return (
              <div
                key={signal.title}
                className="rounded-2xl bg-[#f8fafc] dark:bg-[#eff6ff] border border-slate-200 dark:border-blue-200 p-6 shadow-sm hover:border-[#3b82f6]/50 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {signal.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-700">
                  {signal.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SignalsSection;
