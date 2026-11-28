import { useState } from "react";
import {
  Search,
  Sparkles,
  CheckCircle2,
  MapPin,
  Star,
  AlertCircle,
  ArrowRight,
  ShieldCheck,
  Activity,
} from "lucide-react";

const sampleClinics = [
  "Apex Dental Care",
  "Harborview Med Spa",
  "Metro Dermatology",
];

const HeroSection = ({ inputRef }) => {
  const [clinicName, setClinicName] = useState("");
  const [scanResult, setScanResult] = useState(null);

  const runPreview = (name) => {
    const trimmed = name.trim();
    if (!trimmed) {
      inputRef?.current?.focus();
      return;
    }

    const base = 54 + ((trimmed.length * 7) % 34);
    setScanResult({
      name: trimmed,
      score: base,
      mapPackRank: base > 75 ? "#3" : "#7",
      citationsFound: `${18 + (trimmed.length % 10)} / 30`,
      gbpGaps: base > 75 ? 2 : 5,
    });
  };

  const handleScan = (e) => {
    e.preventDefault();
    runPreview(clinicName);
  };

  const handleSampleClick = (sample) => {
    setClinicName(sample);
    runPreview(sample);
  };

  return (
    <section
      id="hero-scan"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-6 overflow-hidden bg-[#f8fafc] dark:bg-[#eff6ff] border-b border-slate-200/80 dark:border-blue-200/80"
    >
      {/* Subtle blue glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 w-[560px] h-[560px] rounded-full bg-[#3b82f6]/10 dark:bg-blue-400/20 blur-3xl"
      />

      <div className="relative w-full max-w-[1440px] mx-auto px-0 sm:px-2 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Copy & Scan Form */}
          <div className="lg:col-span-6 text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#eff6ff] dark:bg-blue-100 border border-[#3b82f6]/25 dark:border-blue-300 text-[#2563eb] text-xs font-semibold tracking-wide mb-5">
              <Sparkles size={14} />
              Free Instant Scan - No Credit Card
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[56px] font-extrabold tracking-tight text-slate-900 leading-[1.08]">
              How Visible Is Your Clinic{" "}
              <span className="text-[#3b82f6]">on Google?</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 dark:text-slate-700 max-w-xl leading-relaxed">
              Search your clinic name below for a fast local visibility check.
              Then use Curex to fix listings, improve GBP, strengthen map-pack
              rankings, and convert more of the traffic your clinic already
              earns.
            </p>

            {/* Interactive Scan Form */}
            <form
              onSubmit={handleScan}
              className="mt-8 max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 p-2 rounded-2xl bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 shadow-lg shadow-slate-900/[0.04] focus-within:border-[#3b82f6] focus-within:ring-4 focus-within:ring-[#3b82f6]/15 transition-all"
            >
              <div className="flex items-center gap-3 flex-1 px-3 py-2">
                <Search size={19} className="text-[#3b82f6] shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={clinicName}
                  onChange={(e) => setClinicName(e.target.value)}
                  placeholder="Search your clinic name..."
                  aria-label="Clinic name"
                  className="w-full bg-transparent text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0 shadow-md shadow-[#3b82f6]/25"
              >
                Search to Start
                <ArrowRight size={16} />
              </button>
            </form>

            {/* Sample Quick-Fill Chips */}
            <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-600">
              <span>Try a sample:</span>
              {sampleClinics.map((sample) => (
                <button
                  key={sample}
                  type="button"
                  onClick={() => handleSampleClick(sample)}
                  className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 hover:border-[#3b82f6] hover:text-[#2563eb] text-slate-700 font-medium transition-colors cursor-pointer"
                >
                  {sample}
                </button>
              ))}
            </div>

            {/* Trust Strip */}
            <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-blue-200/80 max-w-xl">
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-600">
                Trusted by clinics across the USA to improve visibility and
                patient growth.
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} className="text-[#3b82f6]" />
                  USA-based data
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#3b82f6]" />
                  Fast visibility check
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 size={15} className="text-[#3b82f6]" />
                  No credit card required
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Blue Bento Command Stage */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#eff6ff] via-white to-[#dbeafe] dark:from-[#dbeafe] dark:via-[#eff6ff] dark:to-[#bfdbfe] border border-blue-200 dark:border-blue-300 p-4 sm:p-6 shadow-xl shadow-blue-900/10 text-slate-900">
              {/* Top Status Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-blue-200/80">
                <div className="flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-semibold tracking-wide text-slate-700 uppercase">
                    {scanResult
                      ? `Live Preview: ${scanResult.name}`
                      : "Clinic Visibility Snapshot"}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-blue-200 text-[#2563eb] text-xs font-bold shadow-2xs">
                  <Activity size={13} />
                  Score: {scanResult ? `${scanResult.score}/100` : "84/100"}
                </span>
              </div>

              {/* Dashboard Image */}
              <div className="mt-4 rounded-2xl overflow-hidden border border-blue-200/80 bg-white shadow-sm">
                <img
                  src="/hero-audit-dashboard.avif"
                  alt="Curex Marketing Clinic Local SEO Audit Dashboard"
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Bottom 3 Bento Metric Tiles */}
              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-white/95 border border-blue-200/80 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <MapPin size={13} className="text-[#3b82f6]" />
                    Map-Pack
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                    {scanResult ? `${scanResult.mapPackRank} Locally` : "#3 Locally"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/95 border border-blue-200/80 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Star size={13} className="text-[#3b82f6]" />
                    Citations
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                    {scanResult ? scanResult.citationsFound : "27 / 30"}
                  </p>
                </div>

                <div className="rounded-2xl bg-white/95 border border-blue-200/80 p-3.5 shadow-xs">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <AlertCircle size={13} className="text-[#3b82f6]" />
                    GBP Gaps
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-900 mt-1">
                    {scanResult ? `${scanResult.gbpGaps} Fixes` : "2 Fixes"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
