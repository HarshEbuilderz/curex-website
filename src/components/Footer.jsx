import BrandLogo from "./BrandLogo";

const footerColumns = [
  {
    heading: "Company",
    links: ["Home", "About", "Pricing", "Contact"],
  },
  {
    heading: "Solutions",
    links: [
      "Medical Listings & Local SEO Services",
      "Medical Website Design",
      "Medical SEO Services",
      "Citation Builder",
      "Citation Tracker",
      "GBP Reinstatement Service",
      "Yext Replacement Service",
    ],
  },
  {
    heading: "Free Tools",
    links: [
      "Local Search Preview Tool",
      "Competitor Breakdown Tool",
      "Google Review Link Generator",
      "Missed Revenue Calculator",
    ],
  },
  {
    heading: "Guides",
    links: [
      "Local SEO",
      "Learning Hub",
      "Top Citation Sources by Country",
      "Clinic SEO NAP Variations",
      "Hidden Address GBP Guide",
      "Clinic Visibility Methodology",
    ],
  },
  {
    heading: "Trust",
    links: [
      "Editorial Team",
      "Local SEO Review Team",
      "Clinic Directory",
      "Sitemap",
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-blue-200/80 bg-[#f8fafc] dark:bg-[#eff6ff] pt-14 pb-8 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-8 pb-12 border-b border-slate-200 dark:border-blue-200/80">
          {/* Brand Summary */}
          <div className="lg:col-span-2">
            <a
              href="#top"
              className="inline-flex items-center"
              aria-label="Curex Marketing Home"
            >
              <BrandLogo />
            </a>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-700 max-w-xs leading-relaxed">
              Local SEO software, services, and visibility tools for clinics,
              local businesses, agencies, and multi-location brands.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                {col.heading}
              </h3>
              <ul className="mt-3 space-y-2">
                {col.links.map((label) => (
                  <li key={label}>
                    <a
                      href="#hero-scan"
                      className="text-sm text-slate-600 dark:text-slate-700 hover:text-[#3b82f6] transition-colors"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Status Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© 2026 Curex Marketing. All rights reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a href="#top" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Privacy Policy
            </a>
            <a href="#top" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Cookie Policy
            </a>
            <a href="#top" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Terms of Service
            </a>
            <a href="#top" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Disclaimer
            </a>
            <a href="#top" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Corrections &amp; Removal
            </a>
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
