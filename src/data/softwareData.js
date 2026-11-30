import { MapPin, BarChart3, Globe, Sparkles } from "lucide-react";

export const softwareProducts = [
  {
    id: "gbp-management",
    icon: MapPin,
    color: "#2563eb",
    gradient: "from-[#1e3a8a] via-[#1d4ed8] to-[#2563eb]",
    accentBg: "bg-blue-600",
    label: "GBP Management",
    tagline: "Protect & optimize clinic profiles",
    headline: "Your Google Business Profile — always accurate, always protected",
    subheadline:
      "Unauthorized edits, wrong hours, and missing photos cost you patients every day. Our GBP Management dashboard monitors every change in real time and lets you fix issues before they affect your rankings.",
    image: "/gbp-management-dashboard.avif",
    stats: [
      { value: "3×", label: "More map-pack clicks" },
      { value: "< 2 min", label: "Alert response time" },
      { value: "99.9%", label: "Profile uptime" },
      { value: "30+", label: "Data points monitored" },
    ],
    features: [
      {
        title: "Real-Time Change Alerts",
        desc: "Instant notifications the moment Google detects or accepts a suggested edit to your profile — hours or address changes, photo removals, category shifts.",
        icon: "🔔",
      },
      {
        title: "Profile Health Score",
        desc: "A live score from 0–100 based on completeness, photo freshness, response rate, and consistency with your citations. See exactly what to fix.",
        icon: "📊",
      },
      {
        title: "Multi-Location Dashboard",
        desc: "Manage every clinic location from one screen. Filter by region, sort by health score, and push bulk updates across all profiles in seconds.",
        icon: "🗺️",
      },
      {
        title: "Google Posts Scheduler",
        desc: "Draft, schedule, and publish Google Posts across all locations. Promote offers, events, and services on a recurring calendar.",
        icon: "📅",
      },
      {
        title: "Review Monitoring",
        desc: "See every new review across all locations the moment it's posted. Flag negative reviews, track sentiment trends, and measure response rate.",
        icon: "⭐",
      },
      {
        title: "Duplicate Detection",
        desc: "Automatically surface duplicate or unclaimed listings that dilute your map-pack authority, with one-click suppression requests.",
        icon: "🔍",
      },
    ],
    howItWorks: [
      { step: "Connect", desc: "Link your Google Business Profile(s) to Curex with one OAuth click. No manual setup." },
      { step: "Monitor", desc: "Our system scans your profile every 15 minutes for changes, edits, and new reviews." },
      { step: "Alert", desc: "Instant email or SMS alerts whenever a change is detected that needs your attention." },
      { step: "Fix", desc: "Approve, revert, or update directly from your dashboard — no logging into Google manually." },
    ],
    faq: [
      { q: "What counts as an unauthorized edit?", a: "Any change suggested by a Google user or algorithm that modifies your profile data without your approval — including address, hours, categories, phone numbers, and photos." },
      { q: "How many locations can I manage?", a: "The Growth plan covers up to 3 locations. The Agency plan has no location limit." },
      { q: "Will this work if I already have a GBP?", a: "Yes. You just connect your existing profile. No migration or reconfiguration needed." },
    ],
  },
  {
    id: "rank-tracker",
    icon: BarChart3,
    color: "#4f46e5",
    gradient: "from-[#312e81] via-[#4338ca] to-[#4f46e5]",
    accentBg: "bg-indigo-600",
    label: "Local Rank Tracker",
    tagline: "Monitor map-pack positions",
    headline: "Know exactly where you rank — in every neighbourhood, for every keyword",
    subheadline:
      "One ranking number hides the full picture. Our geo-grid tracker shows your position at dozens of points across your city so you know where patients can find you and where you're invisible.",
    image: "/ranking-intelligence-dashboard.avif",
    stats: [
      { value: "#1–3", label: "Avg. map-pack after 90 days" },
      { value: "50+", label: "Grid points per location" },
      { value: "Weekly", label: "Ranking snapshots" },
      { value: "100+", label: "Keywords tracked" },
    ],
    features: [
      {
        title: "Geo-Grid Heat Map",
        desc: "See your ranking at 50+ latitude/longitude points across your city. Heat map colours show where you're dominant and where you're losing patients.",
        icon: "🗺️",
      },
      {
        title: "Keyword & Service Tracking",
        desc: "Track multiple keywords per location — 'dentist near me', 'family doctor', 'physio open Saturday'. See which services rank and which need work.",
        icon: "🔑",
      },
      {
        title: "Competitor Benchmarks",
        desc: "Add up to 5 competitors and see their ranking grid alongside yours. Identify the exact zones where they outrank you and reverse-engineer their strategy.",
        icon: "🏆",
      },
      {
        title: "Historical Trend Charts",
        desc: "Track ranking changes over time with week-by-week charts. Measure the impact of every GBP update, citation fix, or review campaign you run.",
        icon: "📈",
      },
      {
        title: "Radius & Zip Filtering",
        desc: "Zoom into any radius — 1 mile, 5 miles, 10 miles. Filter by zip code or neighbourhood to understand your true service area coverage.",
        icon: "📍",
      },
      {
        title: "PDF & CSV Exports",
        desc: "Download ranking reports to share with your team or present to stakeholders. White-label export available on Agency plans.",
        icon: "📄",
      },
    ],
    howItWorks: [
      { step: "Define", desc: "Set your clinic location, target keywords, and service radius." },
      { step: "Scan", desc: "We scan 50+ grid points weekly, pulling live Google map-pack data." },
      { step: "Visualise", desc: "Your heat map updates every Monday with fresh data and trend arrows." },
      { step: "Act", desc: "Our recommendations tell you exactly which signals to improve to move the needle." },
    ],
    faq: [
      { q: "How often is ranking data refreshed?", a: "Weekly snapshots by default. Agency plans can request on-demand scans at any time." },
      { q: "What's the difference between grid points and keywords?", a: "Grid points are geographic locations we check. Keywords are the search terms we check at each point. You can have multiple keywords per grid." },
      { q: "Can I track rankings for multiple specialties?", a: "Yes. Each keyword slot is fully customisable. Track 'chiropractor', 'sports physio', and 'massage therapy' simultaneously." },
    ],
  },
  {
    id: "citation-monitor",
    icon: Globe,
    color: "#0284c7",
    gradient: "from-[#0c4a6e] via-[#0369a1] to-[#0284c7]",
    accentBg: "bg-sky-600",
    label: "Citation Monitor",
    tagline: "Audit 30+ healthcare directories",
    headline: "30+ directories. One dashboard. Zero inconsistencies.",
    subheadline:
      "Inconsistent NAP data across directories silently tanks your local rankings. Our Citation Monitor finds every gap, duplicate, and mismatch and shows you exactly how to fix them.",
    image: "/citation-monitoring-dashboard.avif",
    stats: [
      { value: "30+", label: "Directories monitored" },
      { value: "94%", label: "Avg. NAP accuracy after fix" },
      { value: "2 wks", label: "Avg. fix turnaround" },
      { value: "1,200+", label: "Citations audited monthly" },
    ],
    features: [
      {
        title: "30+ Directory Scan",
        desc: "We check Google, Yelp, Healthgrades, Zocdoc, WebMD, Vitals, RateMDs, and 25+ more healthcare directories for your clinic's presence and accuracy.",
        icon: "🌐",
      },
      {
        title: "NAP Consistency Checker",
        desc: "Name, Address, Phone — the three signals Google uses to verify your clinic. We flag every variation and score your overall NAP health.",
        icon: "✅",
      },
      {
        title: "Missing Listing Alerts",
        desc: "Discover directories where your competitors appear but you don't. Missing listings are ranked by estimated ranking impact so you fix the most valuable ones first.",
        icon: "⚠️",
      },
      {
        title: "Duplicate Suppression",
        desc: "Find and suppress duplicate listings that split your citation authority and confuse Google's location algorithms.",
        icon: "🗑️",
      },
      {
        title: "Specialty Directories",
        desc: "Beyond generic directories — we monitor specialty-specific platforms for dental, physio, dermatology, chiropractic, and 20+ other healthcare niches.",
        icon: "🏥",
      },
      {
        title: "Citation Score Benchmark",
        desc: "Compare your citation score against the top 3 clinics ranking above you in the map pack. See the gap and track it closing month by month.",
        icon: "📊",
      },
    ],
    howItWorks: [
      { step: "Scan", desc: "We scan 30+ directories for your clinic's name, address, and phone number." },
      { step: "Score", desc: "Every listing gets a consistency score. A citation health score is calculated for your profile overall." },
      { step: "Prioritise", desc: "Issues are ranked by SEO impact — fix the highest-value problems first." },
      { step: "Monitor", desc: "Monthly re-scans track fixes and alert you to any new inconsistencies that appear." },
    ],
    faq: [
      { q: "Which directories do you monitor?", a: "30+ including Google, Yelp, Bing Places, Healthgrades, Zocdoc, WebMD, Vitals, RateMDs, Foursquare, and specialty-specific directories based on your practice type." },
      { q: "What is NAP?", a: "NAP stands for Name, Address, Phone number. It's the core data Google uses to verify a business's identity across the web. Inconsistencies reduce trust and hurt local rankings." },
      { q: "Can you fix the citations for me?", a: "Yes — our Citation Builder service handles the actual corrections and new submissions as a done-for-you service. The monitor tool tracks and reports; Citation Builder fixes." },
    ],
  },
  {
    id: "lead-automation",
    icon: Sparkles,
    color: "#7c3aed",
    gradient: "from-[#4c1d95] via-[#6d28d9] to-[#7c3aed]",
    accentBg: "bg-violet-600",
    label: "Lead Automation",
    tagline: "Convert traffic into appointments",
    headline: "Turn your website traffic into booked appointments — automatically",
    subheadline:
      "Most clinic websites collect leads during business hours only. Our AI lead automation captures patient intent 24/7, qualifies enquiries instantly, and routes hot leads to your team before they book elsewhere.",
    image: "/ai-chatbot-dashboard.avif",
    stats: [
      { value: "4.2×", label: "More after-hours leads" },
      { value: "< 30s", label: "Avg. first response time" },
      { value: "67%", label: "Lead qualification rate" },
      { value: "24/7", label: "Always-on capture" },
    ],
    features: [
      {
        title: "AI Clinic Chatbot",
        desc: "A trained AI assistant that knows your services, hours, location, and FAQs. It answers patient questions instantly and captures their contact details for follow-up.",
        icon: "🤖",
      },
      {
        title: "After-Hours Lead Capture",
        desc: "7 PM to 10 PM is peak appointment-search time for most clinics. Our bot captures intent when your front desk is closed and queues leads for the morning.",
        icon: "🌙",
      },
      {
        title: "Appointment Intent Routing",
        desc: "When a patient expresses appointment intent, the bot collects their preferred date, service, and insurance, then routes the qualified lead directly to your booking system or staff.",
        icon: "📋",
      },
      {
        title: "Conversation Dashboard",
        desc: "Review every conversation, see drop-off points, track lead volume by day, and measure conversion rates from chat to booked appointment.",
        icon: "💬",
      },
      {
        title: "HIPAA-Conscious Design",
        desc: "No PHI stored in chat. The bot collects only contact and intent data — medical history and clinical details are handled through your secure booking flow.",
        icon: "🔒",
      },
      {
        title: "Embed Anywhere",
        desc: "One script tag embeds the chatbot on any website — WordPress, Wix, Squarespace, custom-built, or Next.js. Works on mobile and desktop.",
        icon: "⚡",
      },
    ],
    howItWorks: [
      { step: "Configure", desc: "Tell us your clinic name, services, hours, and FAQs. We train the AI in 24 hours." },
      { step: "Embed", desc: "Paste one script tag onto your website. The chatbot goes live immediately." },
      { step: "Capture", desc: "The AI engages every visitor, answers questions, and captures lead data 24/7." },
      { step: "Convert", desc: "Qualified leads land in your dashboard every morning, ready for your team to follow up." },
    ],
    faq: [
      { q: "Does the chatbot replace my receptionist?", a: "No — it handles after-hours traffic and common questions so your team can focus on higher-value patient interactions during the day." },
      { q: "Can I customise what the bot says?", a: "Yes. You review and approve all response templates before the bot goes live, and you can update them anytime from your dashboard." },
      { q: "Is it HIPAA compliant?", a: "The bot is designed to avoid collecting or storing Protected Health Information. We recommend consulting your compliance officer before capturing clinical details through any chat interface." },
    ],
  },
];
