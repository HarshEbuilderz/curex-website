import { Link } from "react-router-dom";
import BrandLogo from "./BrandLogo";

const footerColumns = [
  {
    heading: "Company",
    links: [
      { label: "Home", to: "/" },
      { label: "About", to: "/about" },
      { label: "Pricing", to: "/pricing" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "GBP Management Software", to: "/software/gbp-management" },
      { label: "Local Ranking Grids", to: "/software/rank-tracker" },
      { label: "Citation Tracker", to: "/software/citation-monitor" },
      { label: "AI Chatbot Automation", to: "/software/lead-automation" },
      { label: "Medical SEO Services", to: "/services/medical-local-seo" },
      { label: "Medical Website Design", to: "/services/medical-website-design" },
      { label: "Citation Builder", to: "/services/citation-builder" },
      { label: "GBP Reinstatement Service", to: "/services/gbp-reinstatement" },
    ],
  },
  {
    heading: "Free Tools",
    links: [
      { label: "All Free Tools", to: "/tools" },
      { label: "Local Search Preview Tool", to: "/tools/local-search-preview" },
      { label: "Competitor Breakdown Tool", to: "/tools/competitor-breakdown" },
      { label: "Google Review Link Generator", to: "/tools/review-link-generator" },
      { label: "Missed Revenue Calculator", to: "/tools/missed-revenue-calculator" },
    ],
  },
  {
    heading: "Guides",
    links: [
      { label: "Blog & Learning Hub", to: "/blog" },
      { label: "All Software", to: "/software" },
      { label: "All Services", to: "/services" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { label: "About Curex", to: "/about" },
      { label: "Pricing", to: "/pricing" },
      { label: "Contact Support", to: "/contact" },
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
            <Link
              to="/"
              className="inline-flex items-center"
              aria-label="Curex Marketing Home"
            >
              <BrandLogo />
            </Link>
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
                {col.links.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      className="text-sm text-slate-600 dark:text-slate-700 hover:text-[#3b82f6] transition-colors"
                    >
                      {item.label}
                    </Link>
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
            <Link to="/about" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              About
            </Link>
            <Link to="/pricing" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Pricing
            </Link>
            <Link to="/contact" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Contact
            </Link>
            <Link to="/blog" className="hover:text-[#3b82f6] dark:hover:text-[#60a5fa] transition-colors">
              Blog
            </Link>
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
