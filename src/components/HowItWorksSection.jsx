import { useEffect, useRef } from "react";
import { Search, Gauge, MailCheck, ListChecks, ArrowRight } from "lucide-react";

const steps = [
  {
    number: "1",
    title: "Search Your Clinic",
    description: "Type your clinic name - we auto-detect it from Google.",
    icon: Search,
  },
  {
    number: "2",
    title: "See Your Quick Score",
    description: "Instant visibility score from your Google presence.",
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
  const wrapperRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resetCardsForFlow = () => {
      cardRefs.current.forEach((card) => {
        if (!card) return;
        card.style.transform = "none";
        card.style.opacity = "1";
      });
    };

    const onScroll = () => {
      if (!desktopQuery.matches || reducedMotionQuery.matches) {
        resetCardsForFlow();
        return;
      }

      const wrapper = wrapperRef.current;
      if (!wrapper) return;

      const vh = window.innerHeight;
      const wrapperTop =
        wrapper.getBoundingClientRect().top + window.scrollY;
      // How many px we've scrolled into the wrapper
      const scrolled = Math.max(0, window.scrollY - wrapperTop);

      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        // Each card occupies one viewport-height of scroll travel
        const segStart = i * vh;
        const segEnd = (i + 1) * vh;
        const raw = (scrolled - segStart) / (segEnd - segStart);
        const progress = Math.min(1, Math.max(0, raw));

        // Ease-out cubic: fast entry, smooth landing
        const eased = 1 - Math.pow(1 - progress, 3);

        // Start 110vw to the right, land at 0
        const tx = (1 - eased) * 110; // in vw units
        card.style.transform = `translateX(${tx}vw)`;
        card.style.opacity = progress > 0.02 ? "1" : "0";
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    /*
      Desktop (lg+): 500vh scroll "runway" with sticky 100vh container.
      Mobile/Tablet (<lg): normal document flow so stacked cards never clip.
    */
    <div
      ref={wrapperRef}
      className="lg:h-[500vh]"
    >
      <section
        id="how-it-works"
        className="py-16 lg:py-0 lg:sticky lg:top-0 lg:h-screen lg:overflow-hidden px-4 sm:px-6 bg-[#f8fafc] dark:bg-[#eff6ff] border-y border-slate-200 dark:border-blue-200/80 flex flex-col justify-center"
      >
        <div className="max-w-6xl mx-auto w-full">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto mb-10">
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

          {/* Cards – stacked normally on mobile/tablet; slide in from right on desktop scroll */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className="rounded-2xl bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 p-6 flex flex-col gap-5 shadow-sm lg:will-change-[transform,opacity]"
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="w-7 h-7 rounded-full bg-[#3b82f6]/10 dark:bg-blue-100 text-[#2563eb] text-xs font-bold flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">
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

          {/* CTA */}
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
    </div>
  );
};

export default HowItWorksSection;
