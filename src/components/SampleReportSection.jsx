import { CheckCircle2, ArrowRight } from "lucide-react";

const SampleReportSection = ({ onFocusScan }) => {
  return (
    <section id="sample-report" className="py-16 sm:py-20 px-4 sm:px-6 bg-white dark:bg-[#e0efff]">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Sample Snapshot */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b82f6]">
              SAMPLE SNAPSHOT
            </span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              Your Clinic Found Locally{" "}
              <span className="text-[#3b82f6]">
                Chosen First
              </span>
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-700 leading-relaxed">
              Real Reports. Real Insights. Real Results. Full reports include
              audit pages, score breakdowns, competitor insights, and a
              prioritized fix list.
            </p>

            <ul className="mt-6 space-y-3 text-sm text-slate-700">
              {[
                "Full Google Business Profile completeness & category check",
                "30+ healthcare directory citation consistency audit",
                "Side-by-side local competitor map-pack comparison",
                "Prioritized roadmap to capture more patient calls",
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <CheckCircle2
                    size={18}
                    className="text-[#3b82f6] shrink-0 mt-0.5"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Example Report Preview Image */}
          <div className="rounded-2xl bg-[#f8fafc] dark:bg-[#eff6ff] border border-slate-200 dark:border-blue-200 shadow-xl p-2.5">
            <img
              src="/example-report-preview.avif"
              alt="Sample Curex Marketing Local SEO Audit Report Preview"
              className="w-full h-auto rounded-xl object-cover"
              loading="lazy"
            />
          </div>
        </div>

        {/* Final CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1e3a5f] via-[#1e40af] to-[#2563eb] text-white p-8 sm:p-12 text-center shadow-xl border border-blue-500/30">
          <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            Ready to See How Your Clinic Ranks?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-xl mx-auto">
            Search your clinic above for an instant visibility preview, then
            unlock the full Local SEO report by email in under 2 minutes.
          </p>
          <button
            type="button"
            onClick={onFocusScan}
            className="mt-7 inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold transition-colors cursor-pointer shadow-lg shadow-[#3b82f6]/30"
          >
            Search My Clinic Now
            <ArrowRight size={16} />
          </button>
          <p className="mt-4 text-xs text-slate-300/80">
            No credit card. Instant preview. Full report delivered by email.
          </p>
        </div>
      </div>
    </section>
  );
};

export default SampleReportSection;
