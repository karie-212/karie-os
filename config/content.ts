import type {
  AboutRow,
  ContactLink,
  PhotoItem,
  PricingItem,
  ProcessStep,
  Project,
} from "@/types/content";

export const SOCIAL = {
  tiktok: "user1220620600212",
  instagram: "_eirak.06",
  github: "karie-212",
  soundcloud: "karietran",
  email: "thaikiet519@gmail.com",
};

export const TIKTOK_URL = `https://www.tiktok.com/@${SOCIAL.tiktok}`;
export const GITHUB_URL = `https://github.com/${SOCIAL.github}`;
export const INSTAGRAM_URL = `https://instagram.com/${SOCIAL.instagram}`;
export const SOUNDCLOUD_URL = `https://soundcloud.com/${SOCIAL.soundcloud}/sets/c-nghe-thoiii-h-h`;
export const EMAIL_URL = `mailto:${SOCIAL.email}`;

export const PROJECTS: Project[] = [];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery",
    duration: "1-2 days",
    description:
      "Clarify business workflows, traffic assumptions, integrations, and reliability targets before writing a line of code.",
    output: "Written scope brief, edge-case list, and technical constraints",
  },
  {
    number: "02",
    title: "Architecture",
    duration: "2-3 days",
    description:
      "Design database schemas, API contracts, auth boundaries, caching layers, and failure recovery paths up front.",
    output: "Data model ERD, versioned API contract draft, and infra blueprint",
  },
  {
    number: "03",
    title: "Implementation",
    duration: "1-3 weeks",
    description:
      "Build modular services with strict types, clean migrations, structured logging, and predictable error handling.",
    output: "Production codebase, SQL migrations, and staging preview milestones",
  },
  {
    number: "04",
    title: "Hardening",
    duration: "2-4 days",
    description:
      "Run integration tests, query profiling, load checks, and security reviews to eliminate bottlenecks before release.",
    output: "Automated checks, query optimization pass, and security audit notes",
  },
  {
    number: "05",
    title: "Launch & Handover",
    duration: "1-2 days",
    description:
      "Ship with automated CI/CD, health checks, dashboards, and clear technical docs your team can maintain confidently.",
    output: "Live production deploy, CI/CD pipeline, and handover runbook",
  },
];

export const PROCESS_DELIVERABLES: string[] = [
  "Versioned API specification (OpenAPI / typed contracts) and integration examples",
  "Reproducible database migrations, indexing strategy, and seed scripts",
  "Structured logging, health endpoints, and actionable error taxonomy",
  "Containerized deployment setup with environment templates and handover runbook",
];

export const PRICING: PricingItem[] = [
  {
    label: "Backend audit & optimization",
    detail: "Query tuning, bottleneck profiling, API and security review",
    price: "from $150",
  },
  {
    label: "Focused API or microservice",
    detail: "Single bounded service, database schema, auth, and docs",
    price: "from $550",
  },
  {
    label: "Full product backend MVP",
    detail: "Core domain APIs, RBAC, webhooks, background jobs, and deployment",
    price: "from $1,200",
    popular: true,
  },
  {
    label: "High-throughput or distributed platform",
    detail: "Multi-service architecture, queues, caching, and observability",
    price: "from $2,400",
  },
  {
    label: "Custom architecture & retainer",
    detail: "Long-term engineering partnership and technical advisory",
    price: "calculated individually",
  },
];

export const ABOUT_ROWS: AboutRow[] = [
  { label: "Role", value: "Backend Developer" },
  { label: "Focus", value: "APIs, databases & backend services" },
  { label: "Status", value: "Available for projects" },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: "karie-portrait",
    src: "/tran-thai-kiet.jpg",
    title: "Karie",
    album: "Me",
    date: "Dec 2026",
    favorite: true,
  },
  {
    id: "karie-os-wallpaper",
    src: "/bg.png",
    title: "Karie OS Wallpaper",
    album: "Wallpapers",
    date: "Dec 2026",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  { id: "email", label: "Email", value: SOCIAL.email, href: EMAIL_URL },
  { id: "github", label: "GitHub", value: `@${SOCIAL.github}`, href: GITHUB_URL },
  { id: "tiktok", label: "TikTok", value: `@${SOCIAL.tiktok}`, href: TIKTOK_URL },
  { id: "instagram", label: "Instagram", value: `@${SOCIAL.instagram}`, href: INSTAGRAM_URL },
];

export const CONTACT_BRIEF_HINTS: string[] = [
  "What you are building or scaling right now",
  "Current tech stack, constraints, or pain points",
  "Rough target timeline and whether this is new build or refactor",
];
