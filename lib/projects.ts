export type Project = {
  slug: string;
  owner: string;
  repo: string;
  year: string;
  title: string;
  kicker: string;
  summary: string;
  highlights: string[];
  stack: string[];
  stats: { label: string; value: string }[];
  palette: [string, string];
  // weights for the orb's four surface modes: blob, neural, faceted, flow
  shape: [number, number, number, number];
};

export const GITHUB_ACCOUNTS = ["hareemakram", "Hareem2024"];
export const MAIN_GITHUB = "hareemakram";
export const NAME = "Hareem Akram";

export const contact = {
  email: "H.akramnew@gmail.com",
  linkedin: "https://www.linkedin.com/in/hareem-akram",
  linkedinLabel: "linkedin.com/in/hareem-akram",
  github: "https://github.com/hareemakram",
  location: "Siegen, Germany",
  relocate: "Open to relocation",
};

export const headline = "Siegen, Germany · open to working-student roles · 20 h/week";

export const projects: Project[] = [
  {
    slug: "business-pal",
    owner: "Hareem2024",
    repo: "Capstone-Proj",
    year: "2026",
    title: "BusinessPal",
    kicker: "B.Sc. thesis · Full stack AI decision support",
    summary:
      "A decision-support platform for small businesses. It turns business data into ML predictions, KPI health scores, alerts and prioritized action plans, then keeps watching the market with ARIA, a monitoring loop that learns from which suggestions you accept.",
    highlights: [
      "Next.js and FastAPI web app with JWT login, analytics dashboards, competitor maps and PDF export",
      "Gradient boosting beat 2 other models on 150,346 Yelp business records (ROC AUC 0.706)",
      "ARIA agent loop: market snapshots, live WebSocket alerts, a 0–100 health score and replans, with fallbacks for every service",
    ],
    stack: ["Python", "FastAPI", "SQLAlchemy", "scikit-learn", "OpenAI API", "Next.js", "WebSockets"],
    stats: [
      { label: "Records", value: "150,346" },
      { label: "Best ROC AUC", value: "0.706" },
      { label: "Health score", value: "0–100" },
    ],
    palette: ["#ff5b2e", "#ffd2a8"],
    shape: [1, 0, 0, 0],
  },
  {
    slug: "shiptrack",
    owner: "hareemakram",
    repo: "shiptrack",
    year: "2026",
    title: "ShipTrack",
    kicker: "Full stack · Order and shipment tracking",
    summary:
      "An order and shipment tracking app. Customers create parcels and follow them on a public tracking page, operators record scans as parcels move through hubs, and a dashboard shows volume, on time rate per carrier and shipments running late.",
    highlights: [
      "Async FastAPI REST API with JWT auth, customer, operator and admin roles, and a shipment state machine",
      "Redis read through cache invalidated on every write; Celery jobs for notifications and late parcel flags",
      "Open loop load test: p95 latency 65.8 ms → 8.4 ms at 100 requests/s with the cache, 0 errors",
    ],
    stack: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Redis", "Celery", "Alembic", "Docker", "GitHub Actions"],
    stats: [
      { label: "p95 latency", value: "65.8 → 8.4 ms" },
      { label: "Test coverage", value: "95%" },
      { label: "Tests", value: "34" },
    ],
    palette: ["#3ddc84", "#e3ffef"],
    shape: [0.2, 0.3, 0.6, 0.4],
  },
  {
    slug: "pulse",
    owner: "hareemakram",
    repo: "ai-reporting-assistant",
    year: "2026",
    title: "Pulse",
    kicker: "AI reporting assistant · Agentic LLM",
    summary:
      "Ask a question about monthly KPIs in plain English. An LLM agent inspects the schema, writes SQL, runs it under read-only guardrails, and answers with a headline number, a chart and the query it used, so every answer can be checked.",
    highlights: [
      "Agentic tool use with self-correction: failed queries go back to the model to fix",
      "Layered SQL safety: static validator, read-only connection, SQLite authorizer, row cap",
      "8-tile KPI dashboard, 6 auto-chosen chart types, streaming progress, offline demo mode",
    ],
    stack: ["Python", "Claude API", "FastAPI", "SQLite", "Chart.js", "Docker", "pytest"],
    stats: [
      { label: "Automated tests", value: "74" },
      { label: "Orders modelled", value: "~60k" },
      { label: "Agent tools", value: "4" },
    ],
    palette: ["#7a5cff", "#c9f3ff"],
    shape: [0.25, 1, 0, 0],
  },
  {
    slug: "etl",
    owner: "hareemakram",
    repo: "etl-reporting-pipeline",
    year: "2026",
    title: "Reporting ETL",
    kicker: "Data engineering · PostgreSQL",
    summary:
      "Extracts sales data from CSV exports and a REST API, validates every row, and loads clean data into a PostgreSQL star schema that feeds dashboards and BI tools. Bad rows are quarantined with every rule they broke.",
    highlights: [
      "Checksum manifest for incremental loads; API retries with backoff and snapshot fallback",
      "Idempotent upserts in one transaction, advisory lock against overlapping runs",
      "Run history, per-stage timings and a four-page dashboard UI",
    ],
    stack: ["Python", "pandas", "PostgreSQL 16", "FastAPI", "Docker", "GitHub Actions"],
    stats: [
      { label: "Validation rules", value: "29" },
      { label: "Orders", value: "~8.5k" },
      { label: "Currencies", value: "9" },
    ],
    palette: ["#2ec5ff", "#eaf6ff"],
    shape: [0.3, 0, 0, 0.8],
  },
  {
    slug: "fmcg-dashboard",
    owner: "hareemakram",
    repo: "fmcg-month-end-dashboard",
    year: "2026",
    title: "Month-End Close",
    kicker: "Power BI · Financial reporting",
    summary:
      "A month-end financial report for an FMCG business: actuals against rolling forecast and budget, variance explained as volume & mix versus price & discount, forecast accuracy tracking, and drill-downs by product and region.",
    highlights: [
      "Star schema across Date, Product, Customer, Region and Channel",
      "Budget-to-actual waterfall and context-aware MoM / QoQ / YoY",
      "Forecast accuracy (1 − WMAPE), MAPE and bias tracked against a 90% target",
    ],
    stack: ["Power BI", "DAX", "Power Query (M)", "TMDL / PBIP", "Python"],
    stats: [
      { label: "DAX measures", value: "182" },
      { label: "Sales lines", value: "174,800" },
      { label: "Forecast accuracy", value: "91–93%" },
    ],
    palette: ["#f2c94c", "#fff6d8"],
    shape: [0.15, 0, 1, 0],
  },
  {
    slug: "surgical-video",
    owner: "hareemakram",
    repo: "surgical-video-enhancement",
    year: "2026",
    title: "Clear Sight",
    kicker: "C++ · Computer vision · Real-time",
    summary:
      "Real-time enhancement of laparoscopic and endoscopic video. It removes surgical smoke and glare and lifts local contrast while keeping tissue colour accurate, inside a 30 ms per-frame budget, with every requirement traced to a test.",
    highlights: [
      "Tissue-aware dark channel dehazing with temporal smoothing against flicker",
      "Glare 79% → 0%, heavy-smoke PSNR 15.7 → 25.4 dB",
      "15 requirements, 32 tests, CI-published traceability matrix",
    ],
    stack: ["C++17", "OpenCV", "CMake", "FFmpeg", "pytest", "GitHub Actions"],
    stats: [
      { label: "720p latency", value: "8.2 ms" },
      { label: "1080p latency", value: "19.1 ms" },
      { label: "Colour error ΔE", value: "22 → 5.8" },
    ],
    palette: ["#ff3d6e", "#ffe0e6"],
    shape: [0.3, 0, 0, 1],
  },
  {
    slug: "master-data",
    owner: "hareemakram",
    repo: "master-data-quality-check",
    year: "2026",
    title: "Master Data QC",
    kicker: "Process automation · Data governance",
    summary:
      "Weekly automated quality checks on customer, vendor and material master data. Duplicates, gaps and inconsistent records are flagged, the exception report lands in SharePoint, and every data owner gets only their own issues by email.",
    highlights: [
      "Exact and fuzzy duplicates, per-country formats, referential integrity, IBAN checksums",
      "Monday 07:00 Power Automate flow with owner emails and a governance summary",
      "Browser console to upload a workbook and run the checks",
    ],
    stack: ["Excel Power Query", "Office Scripts", "Power Automate", "SharePoint", "TypeScript"],
    stats: [
      { label: "Rules", value: "25" },
      { label: "Planted defects found", value: "168/168" },
      { label: "Tests passing", value: "18/18" },
    ],
    palette: ["#00c896", "#dafff1"],
    shape: [0.2, 0.2, 0.7, 0],
  },
];

export const experience = [
  {
    role: "Software Engineering Intern (Web Development)",
    org: "Atomcamp Arabia",
    place: "Islamabad, Pakistan",
    when: "Jun – Aug 2025",
    points: [
      "Developed and deployed React and TypeScript features with Node.js REST APIs for a platform of 2,000+ trainees.",
      "Added validation and integrity checks to the SQL forum database and wrote SQL extracts for usage reports.",
      "Wrote the documentation for an Enterprise AI executive course run with KSBL, and automated cloud workflows.",
    ],
  },
];

export const education = [
  {
    title: "M.Sc. Computer Science",
    detail: "Complex Intelligent Software Systems",
    org: "Universität Siegen, Germany",
    when: "Oct 2026 – 2028",
  },
  {
    title: "B.Sc. Applied Informatics",
    detail: "With distinction · grade 1.5 (German scale)",
    org: "Vitebsk State University, Belarus",
    when: "2023 – 2026",
  },
];

export const certifications = [
  "OCI 2025 Certified Generative AI Professional (Oracle)",
  "OCI 2025 Certified AI Foundations Associate (Oracle)",
  "Python for Data Science, AI & Development (IBM)",
  "Data Analytics Bootcamp (Atomcamp)",
  "SAP S/4HANA Fundamentals (in progress, 2026)",
];

export const languages = [
  { name: "English", level: "Fluent · C1" },
  { name: "Urdu", level: "Native" },
  { name: "German", level: "A1 · learning" },
];

export const skillGroups = [
  { name: "Engineering", items: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "Redis", "Celery", "Docker", "C++ / OpenCV"] },
  { name: "Reporting & BI", items: ["Power BI", "DAX", "Power Query", "Excel", "KPI dashboards", "Tableau"] },
  { name: "Automation & AI", items: ["Power Automate", "VBA", "Python", "LLMs", "AI agents", "LangChain"] },
  { name: "Data & ETL", items: ["SQL", "PostgreSQL", "ETL", "Data quality", "Master data", "Governance"] },
  { name: "Enterprise", items: ["SAP S/4HANA", "SharePoint", "Microsoft 365", "Agile / Scrum"] },
];

export const skills = [
  "Python", "TypeScript", "React", "FastAPI", "SQL", "PostgreSQL", "Redis", "Docker",
  "Power BI", "Power Automate", "AI Agents", "LLMs", "ETL", "OpenCV", "SAP S/4HANA",
];
