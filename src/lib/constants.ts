export const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const STATS = [
  { value: 10, suffix: "+", label: "Years in Healthcare IT" },
  { value: 150, suffix: "+", label: "Hospitals Served Globally" },
  { value: 7, suffix: "+", label: "Hospital Branches Running" },
  { value: 0, suffix: "", label: "Critical Production Defects" },
  { value: 20, suffix: "+", label: "Modules Tested & Delivered" },
  { value: 300, suffix: "+", label: "Screens Managed" },
];

export const SERVICES = [
  {
    title: "Quality Analysis",
    tagline: "Finding bugs before they find patients.",
    skills: [
      "Smoke Testing",
      "Functional Testing",
      "Integration Testing",
      "System Testing",
      "UAT",
      "Regression Testing",
      "Exploratory Testing",
      "Defect Management",
      "Test Summary Reports",
      "STCM Reports",
      "Test Case Design",
      "Test Charters",
    ],
    description:
      "I don't just follow test scripts. I think like a user, break things creatively, and document everything so nothing slips through. From test charters to traceability matrices — comprehensive coverage is the standard. Zero critical production defects across 150+ hospitals is the track record.",
  },
  {
    title: "Business Analysis",
    tagline: "Translating hospital chaos into developer language.",
    skills: [
      "Requirements Gathering",
      "Specification Documentation",
      "Prototyping",
      "Figma Wireframing",
      "Draw.io Wireframing",
      "Scrum Process",
      "Stakeholder Management",
      "RTM / Traceability Matrix",
      "Client Liaison",
      "Vendor Coordination",
    ],
    description:
      "I sit in meetings where doctors explain what they need, then I turn that into clear specs developers can build from. No ambiguity. No assumptions. Client approval before a single line of code is written. End-to-end business analysis from requirements to prototypes to sign-off.",
  },
  {
    title: "AI-Driven Automation",
    tagline: "Building tools that eliminate manual bottlenecks.",
    skills: [
      "Python Browser Automation",
      "Human-in-the-Loop Validation",
      "GitHub Copilot",
      "PyCharm",
      "Z.ai",
      "OpenCode AI",
      "Bulk Master Data Creation",
      "Excel Data Ingestion",
      "AI-Assisted Development",
    ],
    description:
      "I built a Python automation tool that reads Excel data and auto-fills hospital master-data forms — eliminating days of manual data entry and the need for dedicated data-entry hires. Human-in-the-loop validation ensures data integrity before records are committed. AI coding assistants accelerate development.",
  },
  {
    title: "Healthcare Domain",
    tagline: "10+ years of speaking both clinical and technical.",
    skills: [
      "Hospital Management Systems",
      "EMR / MRD / MCI",
      "NMC & MCI Compliance Visits",
      "Regulatory Data Retrieval & Submission",
      "Supply Chain / Vendor Module",
      "Patient Information Systems",
      "Clinical Workflows",
      "Healthcare Billing",
      "Multi-Tenant Architecture",
      "Compliance & Audit",
      "AI in Healthcare",
      "Paperless Operations",
    ],
    description:
      "Healthcare isn't just another industry vertical. It has its own language, its own regulations, and zero tolerance for downtime. I know both worlds — from appointment booking to AI-powered radiology reports. NMC/MCI inspection facilitation, regulatory data retrieval & submission, supply chain management for vendor operations, compliance, and clinical workflow optimization.",
  },
  {
    title: "Community Tech Delivery",
    tagline: "Bringing technology to non-technical local people — for free.",
    skills: [
      "Free Website Design",
      "Requirements Survey",
      "Local Vendor Support",
      "Responsive Web Design",
      "Client Requirement Analysis",
      "Non-Technical Client Communication",
    ],
    description:
      "I build websites for local shop vendors in Hyderabad — completely free. I survey their business needs, understand their requirements, and deliver ready-to-use websites. Goal: bridge the digital gap for small businesses that can't afford web developers. Jabilicloud Kitchen is one such project where I delivered a cloud kitchen website from scratch.",
  },
  {
    title: "AI Consulting",
    tagline: "Helping teams adopt AI where it actually pays off.",
    skills: [
      "AI Tooling Selection",
      "Workflow Automation Advisory",
      "AI-Assisted Development",
      "Prompt Engineering",
      "AI Adoption Roadmaps",
      "Free-Tier AI Stacks",
      "Human-in-the-Loop Safeguards",
    ],
    description:
      "I advise teams on where AI genuinely saves time — from coding assistants to automated content pipelines. I evaluate tools, design human-in-the-loop safeguards, and build working prototypes on free-tier stacks so value is proven before any licence is bought. Real deployments, not slide decks.",
  },
];

export const TIMELINE = [
  {
    period: "Apr 2023 - Present",
    role: "Senior Software Engineer & Quality Analyst Lead",
    company: "Kamineni Hospitals Medical College & Research Institute",
    location: "Hyderabad",
    duration: "3+ Years",
    highlights: [
      "Leading QA & BA for TrioTree HMS across 7+ Kamineni Hospital locations on shared multi-tenant database",
      "NMC / MCI compliance facilitation: as a Medical College & Research Institute, we host frequent NMC & MCI departmental inspections on-premise — retrieve and submit required data from system reports to regulatory authorities on demand",
      "When ready-made reports don't exist or don't match the required data format, write backend SQL queries to pull customized data and deliver it to inspectors — ensuring compliance readiness at all times",
      "Manage the Bishak supply module — Kamineni's separate facility within the hospital network that supplies to other hospitals — handling procurement, inventory & supply chain operations",
      "Designed & built Python browser-automation tool (with GitHub Copilot) eliminating manual data-entry bottleneck — removing need for dedicated data-entry staff",
      "Engineered human-in-the-loop safeguard for sensitive master-data: automation fills, human confirms creation",
      "Directing major enhancements: EMR, MRD/MCI, Patient Portal, Dashboards, Mobile App, Kiosk",
      "Managing enterprise integrations: Tally (Accounting), LIS, PACS, SMS/WhatsApp",
      "Facilitating daily stakeholder & vendor sync meetings via Odoo Ticketing System",
      "Leading KT sessions and mentoring new team members on healthcare domain & QA standards",
    ],
    tools: ["Python", "MySQL", "Tomcat", "IIS", "GCP", "Odoo", "GitHub Copilot"],
  },
  {
    period: "Jul 2016 - Mar 2023",
    role: "Senior Quality Analyst & Business Analyst",
    company: "Ideas2IT Technologies Private Limited",
    location: "Chennai",
    duration: "6 Years 9 Months",
    highlights: [
      "Led QA for IdeaMed — in-house multi-tenant HMS with 150+ global implementations across 20+ countries",
      "Executed end-to-end business analysis: requirements gathering, specification docs, prototyping, client sign-off",
      "Managed complete deployment lifecycle: pre-release checks, production releases, Linux & cloud infrastructure",
      "Conducted exploratory testing with test charters; authored test summary & STCM reports for full traceability",
      "Designed production infrastructure for multi-currency, multi-timezone, multi-tenant operations",
      "Created RTM reports for production releases; used GoodDay for Agile (Scrum) task & defect tracking",
      "Prepared data analytics reports and supported quarterly P&L analysis for revenue tracking",
    ],
    tools: ["MySQL", "Tomcat", "Jasperserver", "GoodDay", "Figma", "Draw.io"],
  },
];

export const TECH_STACK = {
  "Automation & AI": [
    "Python Browser Automation",
    "GitHub Copilot",
    "PyCharm",
    "Z.ai",
    "OpenCode AI",
    "AI Master Data Creation",
    "Human-in-the-Loop Validation",
    "GitHub Actions CI/CD",
  ],
  Databases: ["MySQL", "SQL Queries", "SQL Server Basics"],
  Servers: ["Tomcat Configuration", "IIS Basic Operations", "Windows Server Basic"],
  Cloud: ["Google Cloud Platform", "AWS (Basic)", "VPS Environment", "Linux Commands"],
  Testing: [
    "Manual Testing",
    "Defect Tracking",
    "Test Management & Reporting",
    "Exploratory Testing",
    "Test Charters",
  ],
  "Business Analysis": [
    "Figma Wireframing",
    "Draw.io Wireframing",
    "Prototyping",
    "RTM / Traceability Matrix",
    "Specification Documentation",
  ],
  "Ticketing & BI": ["Odoo", "GoodDay", "PowerBI", "Data Analytics"],
  Healthcare: [
    "HMS Systems",
    "Tally Integration",
    "LIS & PACS",
    "SMS/WhatsApp",
    "QR Code Generation",
    "NMC / MCI Compliance",
    "Supply Chain Management",
    "Regulatory Reporting",
  ],
  "Office & Collab": ["MS Office Suite", "Email & Communication Tools"],
  "Community Impact": ["Free Web Design", "Local Vendor Support", "Non-Technical Client Delivery"],
  Interests: ["Blockchain", "Web3", "AI in Healthcare", "Cloud Security"],
};

export const PROJECTS = [
  {
    title: "AI-Assisted Master-Data Automation",
    subtitle: "Python Browser Automation Tool",
    stats: "Eliminated data-entry bottleneck | Human-in-the-loop | Self-developed",
    description:
      "TrioTree (vendor HMS) lacked bulk/Excel upload for master data, forcing manual multi-day data-entry cycles and dedicated temporary hires for new-branch rollouts. Built a Python browser-automation solution with AI coding assistance (GitHub Copilot, PyCharm) that ingests Excel data and auto-fills it into the application. Implemented human-in-the-loop safeguard for sensitive data — automation fills and validates each record, while final 'Create' confirmation remains manual.",
    tech: ["Python", "PyCharm", "GitHub Copilot", "Browser Automation", "Excel"],
    highlights: [
      "Automated bulk master-data creation from Excel into TrioTree HMS forms",
      "Human-in-the-loop: automation fills, human confirms — preventing unreviewed bulk commits",
      "Eliminated need for dedicated data-entry operators for master-data creation",
      "Cut new-branch/master-data setup time from days to hours",
      "Developed with AI coding assistance (GitHub Copilot) to accelerate development",
    ],
  },
  {
    title: "IdeaMed - Hospital Management System",
    subtitle: "Multi-Tenant HMS Product",
    stats: "150+ hospitals | 20+ countries | 20+ modules | 300+ screens",
    description:
      "Industry-leading HMS product for single-specialty, multi-specialty, and medical-college hospitals with 150+ global implementations. Enterprise-grade quality across 20+ modules, 300+ screens, and 150+ reports. Multi-currency, multi-timezone, multi-tenant support on shared database architecture across N branch locations.",
    tech: ["MySQL", "Tomcat", "Jasperserver", "Radaptive"],
    highlights: [
      "300+ screens and 150+ reports with comprehensive test coverage",
      "Multi-currency, multi-timezone, multi-tenant support across 20+ countries",
      "Common database infrastructure across N branch locations",
      "Zero critical production defects across all implementations",
      "Deployed across Ubuntu/Linux and cloud environments",
    ],
  },
  {
    title: "TrioTree HMS",
    subtitle: "Vendor HMS Support & AI Enhancement",
    stats: "7 branches | AI-powered | Paperless Operations",
    description:
      "Vendor-owned HMS deployed across 7+ Kamineni Hospital locations on shared multi-tenant database. Coordinated vendor-delivered enhancements: EMR, MRD/MCI, Patient Portal, Mobile App, Kiosk. Led QA for AI-powered radiology report generation via voice and keyword input. Drove integrations for Tally, LIS, PACS, and SMS/WhatsApp for paperless clinical operations.",
    tech: ["MySQL", "Tomcat", "IIS", "GCP"],
    highlights: [
      "AI-powered radiology reports from voice & keywords",
      "Multi-tenant shared database across 7+ hospital branches",
      "Enterprise integrations: Tally, LIS, PACS, SMS/WhatsApp",
      "EMR, Patient Portal, Mobile App, Kiosk development & QA",
      "10+ modules, 100+ screens, 50+ reports for Indian healthcare standards",
    ],
  },
  {
    title: "NMC / MCI Compliance & Bishak Supply Chain Management",
    subtitle: "Regulatory Facilitation & Vendor Operations | Kamineni Medical College & Research Institute",
    stats: "Medical College Hospital | NMC/MCI Visits | Bishak Supply Module",
    description:
      "Kamineni Hospitals Medical College & Research Institute hosts frequent departmental inspections from the National Medical Commission (NMC) and Medical Council of India (MCI) on-premise. Whenever authorities demand data submission, I retrieve it from ready-made system reports. When those reports don't exist or don't match the required format, I write backend SQL queries to pull customized data and deliver it to inspectors — facilitating compliance requirements end to end. Additionally, Kamineni operates a separate supply facility called Bishak within the hospital network that supplies to other hospitals, and I manage that supply chain module covering procurement, inventory, and vendor operations.",
    tech: ["MySQL", "SQL Queries", "Regulatory Compliance", "Supply Chain", "Vendor Management"],
    highlights: [
      "Facilitate NMC & MCI inspection visits — retrieve and submit compliance data to regulatory authorities from system reports",
      "When ready-made reports are unavailable or the required data format doesn't exist, write backend SQL queries to pull customized data",
      "Manage the Bishak supply module — separate facility within Kamineni's hospital network supplying to other hospitals",
      "Ensure zero compliance downtime during unannounced regulatory audits",
      "Coordinate data requirements between clinical departments and external authorities",
    ],
  },
  {
    title: "MetaBase Reporting Tool",
    subtitle: "Internal Reporting Server | Kamineni Hospitals",
    stats: "15-min auto-refresh | SQL-driven | Android TV Display",
    description:
      "Observed a key pain point at Kamineni Hospitals: patient attenders were spending excessive time in the insurance department, repeatedly inquiring about claim status — causing long wait times, staff overload, and poor patient experience. Analyzed the root cause: lack of real-time visibility into claim progress. Designed and deployed a solution using MetaBase — a lightweight reporting tool running on a local computer (no dedicated server). SQL queries pull live claim data from the database. Used MetaBase's built-in publishing facility to open reports in full-screen mode on Android TVs placed across hospital departments. Configured auto-refresh every 15 minutes so patients always see the latest claim status. Result: patients now check claim status themselves on Android TVs — eliminating queues, reducing staff inquiry hours, and significantly improving patient satisfaction.",
    tech: ["MetaBase", "SQL", "MySQL", "Android TV", "Data Visualization"],
    highlights: [
      "Identified pain point: patient attenders queuing at insurance desks for claim status updates",
      "Root cause analysis: no real-time visibility into claim progress for patients",
      "Solution: MetaBase reporting server on a local computer — lightweight, no dedicated server",
      "SQL queries pulling live patient insurance & claim data",
      "MetaBase publishing facility — full-screen mode on Android TVs",
      "Auto-refresh every 15 minutes for real-time updates",
      "Result: patients self-service, reduced queues, improved satisfaction",
    ],
  },
  {
    title: "Power BI Report Server",
    subtitle: "Enterprise Reporting Infrastructure | Kamineni Hospitals",
    stats: "On-premise | SQL Server | Interactive Dashboards",
    description:
      "Implemented Power BI Report Server at Kamineni Hospitals for enterprise-grade on-premise reporting. Connected to hospital database via SQL Server DirectQuery for real-time data access. Built interactive dashboards for departments — patient flow, revenue analytics, bed occupancy, and operational KPIs. Enabled hospital management to make data-driven decisions with drill-through capabilities and scheduled data refresh.",
    tech: ["Power BI", "SQL Server", "DAX", "Power Query", "On-Premise Gateway"],
    highlights: [
      "Deployed on-premise Power BI Report Server for secure hospital data reporting",
      "SQL Server DirectQuery for real-time patient and operational data",
      "Interactive dashboards: patient flow, revenue, bed occupancy, KPIs",
      "Drill-through reports for department-level analysis",
      "Scheduled data refresh and row-level security implementation",
    ],
  },
];

export const PERSONAL_PROJECTS = [
  {
    title: "Published Author — Practical AI in Healthcare",
    subtitle: "3-Book Series | Gumroad, KDP, Google Play",
    stats: "3 books | Multi-platform | AI + Healthcare",
    description:
      "Authored a 3-book series on AI adoption in healthcare — covering do's and don'ts, patient data safeguarding, and hospital implementation roadmaps. Published across Gumroad, Amazon KDP, and Google Play Books.",
    tech: ["Technical Writing", "AI in Healthcare", "Gumroad", "Amazon KDP", "Google Play"],
    highlights: [
      "Book 1: AI in Healthcare — The Do's and Don'ts",
      "Book 2: Stop AI From Leaking Patient Data",
      "Book 3: Healthy AI Implementation Roadmap for Hospitals",
      "Multi-platform distribution: Gumroad, Amazon KDP, Google Play Books",
    ],
  },
  {
    title: "Free Websites for Local Vendors",
    subtitle: "Delivering Technology to Non-Technical Local People",
    stats: "100% Free | Community Service | Real Businesses",
    description:
      "Built websites for local shop vendors in Hyderabad — completely free of charge. Surveyed their business needs, understood their requirements, designed and delivered websites tailored to their products and services. Goal: bridge the digital gap for small businesses that can't afford web developers.",
    tech: ["Web Design", "HTML", "CSS", "JavaScript", "Responsive Design"],
    highlights: [
      "Surveyed local vendors to understand their business and customer needs",
      "Designed and built websites for non-technical shop owners — 100% free",
      "Delivered ready-to-use websites with product/service listings and contact info",
      "Empowered small businesses to establish an online presence",
      "Achieved: delivered technology to non-technical local people",
    ],
  },
  {
    title: "Jabilicloud Kitchen",
    subtitle: "Cloud Kitchen Website | Local Vendor Project",
    stats: "Free Service | Client Requirement Delivery | Live Website",
    description:
      "Built a website for Jabilicloud Kitchen — a local cloud kitchen vendor. Conducted a requirements survey, understood their menu, ordering process, and delivery model. Designed and delivered a clean, functional website showcasing their kitchen offerings. Part of the free local vendor initiative to bring technology to small food businesses.",
    tech: ["Web Design", "HTML", "CSS", "JavaScript", "Responsive Design"],
    highlights: [
      "Conducted requirements survey with the cloud kitchen owner",
      "Designed website showcasing menu, pricing, and ordering details",
      "Delivered a responsive, mobile-friendly website — free of cost",
      "Client satisfaction: vendor loved the final website and used it for their business",
      "Part of initiative to deliver technology to non-technical local people",
    ],
  },
  {
    title: "YouTube Automation Pipeline",
    subtitle: "RSS Feed → Voice → Video → Publish | 100% Free",
    stats: "100% Free | RSS → MP3 → Video → YouTube",
    description:
      "Fully automated content pipeline running on GitHub Actions free tier. Fetches news from RSS feeds, converts to voice using EdgeTTS, creates visuals with AI, assembles videos with FFmpeg, and publishes to YouTube.",
    tech: ["Python", "GitHub Actions", "EdgeTTS", "FFmpeg", "RSS Feeds"],
    highlights: [
      "100% free infrastructure — GitHub Actions free tier",
      "RSS news feeds → article extraction → script generation",
      "Text-to-speech MP3 creation using Microsoft Edge neural voices",
      "Auto-publish to YouTube with title, description & tags",
    ],
  },
  {
    title: "Healthcare Updates India",
    subtitle: "Real-Time Healthcare News Portal | 7 Categories",
    stats: "166+ Articles | 7 Categories | Hourly Updates",
    description:
      "A comprehensive healthcare news aggregator covering Telangana, MCI/NMC, regulations, hospitals, launches, central govt, and healthcare technology. Auto-updates every hour via GitHub Actions, deployed on Vercel with a 7-day rolling archive and date filter UI.",
    tech: ["Python", "GitHub Actions", "Vercel", "RSS Feeds", "Google News API", "Healthcare Tech"],
    highlights: [
      "7 categories: Telangana, MCI/NMC, Rules & Regulations, Hospitals, Launches, Central Govt, Healthcare Tech",
      "Healthcare Tech Boom section: AI/ML, MedTech, Telehealth, Genomics, Robotics, Startups",
      "Hourly auto-updates via GitHub Actions — zero manual intervention",
      "7-day rolling archive with date filter UI (Today, Yesterday, Last 7 Days, Custom)",
      "Deployed on Vercel — live at healthcare-updates-sooty.vercel.app",
    ],
  },
  {
    title: "ToolVerse — AI Tools Directory",
    subtitle: "Free vs Paid | Alternatives | Rankings | 12 Categories",
    stats: "100+ Tools | 12 Categories | Free Alternatives",
    description:
      "A comprehensive AI tools directory helping users find the right AI tool for every task. Compare free vs paid, discover free alternatives, see ratings and rankings across 12 categories including Writing, Image, Video, Code, Audio, and more.",
    tech: ["HTML", "CSS", "JavaScript", "AI Tools Research", "UI/UX Design"],
    highlights: [
      "100+ AI tools catalogued across 12 categories with search and filter",
      "Free vs Paid badges with pricing info for every tool",
      "Free alternatives listed for every paid tool",
      "Ratings and rankings with star scores",
      "Deployed on Vercel and GitHub Pages",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Requirements",
    subtitle: "Gathering",
    description:
      "Hospital stakeholder interviews, pain points identification, clinical workflow analysis, vendor coordination",
  },
  {
    step: "02",
    title: "Analysis",
    subtitle: "Documentation",
    description:
      "Figma wireframes, specification docs, RTM creation, Scrum process management, prototyping",
  },
  {
    step: "03",
    title: "Testing",
    subtitle: "Execution",
    description:
      "Test case design, defect management, UAT coordination, exploratory testing, human-in-the-loop validation",
  },
  {
    step: "04",
    title: "Delivery",
    subtitle: "Deployment",
    description:
      "Production deployment, knowledge transfer, team mentoring, continuous monitoring, automation tooling",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Engineering (B.E.)",
  specialization: "Electronics and Communication Engineering",
  college: "C. Abdul Hakeem College of Engineering and Technology",
};

export const CERTIFICATIONS = [
  {
    name: "Google AI Essentials",
    status: "Completed",
    issuer: "Google",
  },
  {
    name: "Microsoft Career Essentials in Generative AI",
    status: "Completed",
    issuer: "Microsoft",
  },
  {
    name: "Power BI",
    status: "Completed",
    issuer: "Microsoft",
  },
];

export const CONTACT = {
  email: "Imthiyazzilaan@gmail.com",
  phone: "+91-8695067338",
  location: "Hyderabad, India",
  linkedin: "https://linkedin.com/in/mohammed-imthiyaz-a-63266446/",
  github: "https://github.com/imthiyazimi",
};
