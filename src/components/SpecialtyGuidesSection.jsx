import {
  Smile,
  Sparkles,
  HeartPulse,
  Stethoscope,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

const guides = [
  {
    title: "Local SEO for Dentists",
    description:
      "Rank in Google's local pack for dental searches in your area",
    icon: Smile,
  },
  {
    title: "Local SEO for Dermatologists",
    description:
      "Attract more patients searching for dermatology clinics nearby",
    icon: Stethoscope,
  },
  {
    title: "Local SEO for Med Spas",
    description:
      "Dominate local search results for aesthetic and med spa services",
    icon: Sparkles,
  },
  {
    title: "Local SEO for Gynecologists",
    description:
      "Improve your clinic's visibility for OB-GYN related searches",
    icon: HeartPulse,
  },
  {
    title: "Google Ranking for Clinics",
    description:
      "Understand the key factors that determine your clinic's Google position",
    icon: MapPin,
  },
  {
    title: "Browse Clinic Directory",
    description:
      "Explore clinic visibility scores across cities and specialties",
    icon: MapPin,
  },
];

const SpecialtyGuidesSection = () => {
  return (
    <section
      id="specialty-guides"
      className="py-16 sm:py-20 px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200/80"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">
            SPECIALTY GUIDES
          </span>
          <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Local SEO Guides by Specialty
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-700">
            We build tailored local SEO strategies for different clinic types -
            because a dentist&apos;s ranking factors aren&apos;t the same as a
            med spa&apos;s
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((guide) => {
            const Icon = guide.icon;
            return (
              <a
                key={guide.title}
                href="#hero-scan"
                className="group rounded-2xl bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 p-6 hover:border-[#3b82f6] transition-all flex flex-col justify-between shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center">
                      <Icon size={18} />
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-slate-400 group-hover:text-[#3b82f6] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-700 leading-relaxed">
                    {guide.description}
                  </p>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SpecialtyGuidesSection;
