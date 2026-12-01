export type Project = {
  slug: string;
  repo: string;
  title: string;
  kicker: string;
  summary: string;
  highlights: string[];
  stack: string[];
  stats: { label: string; value: string }[];
  palette: [string, string];
  shape: number; // drives the 3D orb's form while this project is in view
};

export const GITHUB_USER = "Hareem2024";
export const NAME = "Hareem Akram";

export const projects: Project[] = [
  {
    slug: "business-pal",
    repo: "Capstone-Proj",
    title: "Business Pal",
    kicker: "Full-stack AI · Capstone",
    summary:
      "A growth co-pilot for small businesses. It turns a cafe's or shop's inputs into a prioritized growth plan, a success-likelihood score and nearby competitor intelligence, then keeps watching the market with ARIA, an always-on monitoring loop.",
    highlights: [
      "ARIA loop: market snapshots, diffed into alerts and a 0–100 health score",
      "Learns from accept / reject decisions to steer future plan revisions",
      "Live updates over WebSockets, competitor maps, PDF export",
    ],
    stack: ["Next.js", "FastAPI", "scikit-learn", "OpenAI", "SQLAlchemy", "Leaflet", "WebSockets"],
    stats: [
      { label: "Health score", value: "0–100" },
      { label: "Monitor cycle", value: "24h" },
      { label: "Live tick", value: "~5s" },
    ],
    palette: ["#ff5b2e", "#ffd2a8"],
    shape: 0,
  },
  {
    slug: "job-recommender",
    repo: "Skill-Based-Job-Recommender",
    title: "Intelligent Hiring Portal",
    kicker: "ML · NLP · Platform",
    summary:
      "Matches a developer's skills against the live job market. Resumes are parsed with transformer NLP, compared to fresh listings with vector embeddings, and turned into skill-gap scores, learning roadmaps and project ideas.",
    highlights: [
      "Background workers collect listings from the last 24 hours",
      "Embedding similarity for match scores and skill gaps",
      "Time-series forecasting of skill demand, plus an AI mentor chat",
    ],
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Celery", "Transformers", "Docker"],
    stats: [
      { label: "Listings window", value: "24h" },
      { label: "Matching", value: "Embeddings" },
      { label: "Workers", value: "Celery" },
    ],
    palette: ["#6b5bff", "#b8f2ff"],
    shape: 1,
  },
  {
    slug: "vision-train",
    repo: "news-image-classifier",
    title: "Vision Train",
    kicker: "Deep learning · Computer vision",
    summary:
      "An end-to-end image pipeline: it scrapes images from news sites, labels them automatically with CLIP, and trains a custom CNN to sort new images into ten news categories.",
    highlights: [
      "Zero-shot CLIP labelling at 85–90% accuracy",
      "Four-block CNN, about 27M parameters, with augmentation",
      "Transfer-learning options with VGG16 and ResNet50",
    ],
    stack: ["Python", "TensorFlow", "PyTorch", "CLIP", "TensorBoard"],
    stats: [
      { label: "Val. accuracy", value: "75–85%" },
      { label: "Inference", value: "50–100ms" },
      { label: "Classes", value: "10" },
    ],
    palette: ["#00d68f", "#e9ff70"],
    shape: 2,
  },
  {
    slug: "delaypilot",
    repo: "DelayPilot-Data-Pipeline",
    title: "DelayPilot",
    kicker: "Data engineering",
    summary:
      "A flight-delay data pipeline. It ingests historical flight and weather data, cleans and validates it, lands it in Snowflake and produces ML-ready features, with live weather pulled in for real-time predictions.",
    highlights: [
      "Modular stages: ingest, clean, store, analyze, engineer",
      "Raw and ML-ready tables in Snowflake",
      "Real-time feature prep from the OpenWeatherMap API",
    ],
    stack: ["Python", "Snowflake", "pandas", "OpenWeatherMap API"],
    stats: [
      { label: "Warehouse", value: "Snowflake" },
      { label: "Stages", value: "6" },
      { label: "Mode", value: "Batch + live" },
    ],
    palette: ["#2ec5ff", "#f4f1ea"],
    shape: 3,
  },
];

export const skills = [
  "Python", "Machine Learning", "Data Pipelines", "Next.js", "React", "FastAPI",
  "TensorFlow", "PyTorch", "Snowflake", "PostgreSQL", "Redis", "Docker", "LLMs", "NLP",
];
