import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  ChevronDown,
  MapPin,
  BarChart3,
  Globe,
  Sparkles,
  ShieldCheck,
  Activity,
  Wrench,
  Search,
  FileSearch,
  Star,
  Calculator,
  Sun,
  Moon,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

const menuGroups = {
  software: {
    label: "Local SEO Software",
    items: [
      {
        name: "GBP Management",
        desc: "Protect & optimize clinic profiles",
        icon: MapPin,
        href: "/software/gbp-management",
      },
      {
        name: "Local Rank Tracker",
        desc: "Monitor map-pack positions",
        icon: BarChart3,
        href: "/software/rank-tracker",
      },
      {
        name: "Citation Monitor",
        desc: "Audit 30+ healthcare directories",
        icon: Globe,
        href: "/software/citation-monitor",
      },
      {
        name: "Lead Automation",
        desc: "Convert traffic into appointments",
        icon: Sparkles,
        href: "/software/lead-automation",
      },
    ],
  },
  services: {
    label: "Listings & SEO Services",
    items: [
      {
        name: "Medical Local SEO",
        desc: "Done-for-you clinic visibility",
        icon: ShieldCheck,
        href: "/services/medical-local-seo",
      },
      {
        name: "Medical Website Design",
        desc: "High-converting medical sites",
        icon: Activity,
        href: "/services/medical-website-design",
      },
      {
        name: "Citation Builder",
        desc: "Fix & expand directory listings",
        icon: MapPin,
        href: "/services/citation-builder",
      },
      {
        name: "GBP Reinstatement",
        desc: "Recover suspended profiles",
        icon: Wrench,
        href: "/services/gbp-reinstatement",
      },
    ],
  },
  tools: {
    label: "Free Tools",
    items: [
      {
        name: "Local Search Preview Tool",
        desc: "Instant clinic visibility check",
        icon: Search,
        href: "/tools/local-search-preview",
      },
      {
        name: "Competitor Breakdown Tool",
        desc: "See who outranks you locally",
        icon: FileSearch,
        href: "/tools/competitor-breakdown",
      },
      {
        name: "Google Review Link Generator",
        desc: "Create Google review links",
        icon: Star,
        href: "/tools/review-link-generator",
      },
      {
        name: "Missed Revenue Calculator",
        desc: "Estimate missed patient calls",
        icon: Calculator,
        href: "/tools/missed-revenue-calculator",
      },
    ],
  },
};

const Navbar = ({ onFocusScan }) => {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [blueMode, setBlueMode] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") === "dark";
    }
    return false;
  });

  const navContainerRef = useRef(null);

  useEffect(() => {
    if (blueMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [blueMode]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (navContainerRef.current && !navContainerRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleScan = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    onFocusScan?.();
  };

  return (
    <header
      ref={navContainerRef}
      className="sticky top-0 z-50 w-full bg-white/60 dark:bg-[#eff6ff]/65 backdrop-blur-xl backdrop-saturate-150 border-b border-slate-200/60 dark:border-blue-200/60"
    >
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Logo */}
        <Link
          to="/"
          onClick={() => setOpenMenu(null)}
          className="flex items-center shrink-0"
          aria-label="Curex Marketing Home"
        >
          <BrandLogo />
        </Link>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {Object.entries(menuGroups).map(([key, group]) => {
            const isOpen = openMenu === key;
            return (
              <div key={key} className="relative">
                <button
                  type="button"
                  onClick={() => setOpenMenu(isOpen ? null : key)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                    isOpen
                      ? "bg-[#eff6ff] dark:bg-blue-200/70 text-[#2563eb]"
                      : "text-slate-600 dark:text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 dark:hover:bg-blue-100/80"
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="absolute left-0 top-[calc(100%+10px)] w-72 rounded-2xl bg-white dark:bg-[#f0f7ff] border border-slate-200 dark:border-blue-200 shadow-xl p-2 space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-blue-100/60 transition-colors group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-[#eff6ff] dark:bg-blue-100 text-[#2563eb] flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-[#3b82f6] group-hover:text-white transition-colors">
                            <Icon size={15} />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-slate-900">
                              {item.name}
                            </div>
                            <div className="text-xs text-slate-500">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}

          <Link
            to="/blog"
            onClick={() => setOpenMenu(null)}
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 dark:hover:bg-blue-100/80 transition-colors"
          >
            Learning Hub
          </Link>

          <Link
            to="/pricing"
            onClick={() => setOpenMenu(null)}
            className="px-3.5 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-700 hover:text-slate-900 hover:bg-slate-100/80 dark:hover:bg-blue-100/80 transition-colors"
          >
            Pricing
          </Link>
        </nav>

        {/* Right: Utility & CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setBlueMode((prev) => !prev)}
            aria-label={blueMode ? "Switch to white theme" : "Switch to blue theme"}
            title={blueMode ? "Switch to White Theme" : "Switch to Blue Theme"}
            className="w-9 h-9 rounded-lg border border-slate-200 dark:border-blue-300 bg-white dark:bg-blue-100 flex items-center justify-center text-slate-600 dark:text-[#2563eb] hover:border-[#3b82f6]/60 transition-colors cursor-pointer"
          >
            {blueMode ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={handleScan}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3b82f6] hover:bg-[#2563eb] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm shadow-[#3b82f6]/25"
          >
            Run Free Scan
            <ArrowRight size={15} />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="lg:hidden w-9 h-9 rounded-lg border border-slate-200 dark:border-blue-200 bg-white dark:bg-[#f0f7ff] flex items-center justify-center text-slate-900 cursor-pointer"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-16 h-[calc(100dvh-4rem)] z-50 bg-white/95 dark:bg-[#eff6ff]/95 backdrop-blur-xl border-t border-slate-200 dark:border-blue-200 px-6 py-6 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-2">
            {[
              { label: "Local SEO Software", href: "/software", isLink: true },
              { label: "Listings & SEO Services", href: "/services", isLink: true },
              { label: "Free Tools", href: "/tools", isLink: true },
              { label: "Learning Hub", href: "/blog", isLink: true },
              { label: "Pricing", href: "/pricing", isLink: true },
            ].map((item) => (
              item.isLink ? (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold text-slate-800 hover:bg-slate-100 dark:hover:bg-blue-100/80 transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} className="text-[#3b82f6]" />
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold text-slate-800 hover:bg-slate-100 dark:hover:bg-blue-100/80 transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowRight size={16} className="text-[#3b82f6]" />
                </a>
              )
            ))}
          </div>

          <div className="pt-6 pb-4 border-t border-slate-200/80 dark:border-blue-200/80">
            <button
              type="button"
              onClick={handleScan}
              className="w-full py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white text-base font-semibold cursor-pointer shadow-md shadow-[#3b82f6]/25 inline-flex items-center justify-center gap-2"
            >
              Run Free Scan
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
