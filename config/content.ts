import type {
  AboutRow,
  ContactLink,
  FocusArea,
  PricingItem,
  ProcessStep,
  Project,
} from "@/types/content";

export const SOCIAL = {
  tiktok: "user1220620600212",
  instagram: "karie",
  github: "karie-212",
  soundcloud: "karietran",
  email: "karie@example.com",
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
  { label: "Specialization", value: "APIs, data modeling, queues, and cloud services" },
  { label: "Work format", value: "Architecture + implementation + production launch" },
  { label: "System", value: "KARIE" },
  { label: "Status", value: "Available for new projects" },
  { label: "Sleep mode", value: "Scheduled maintenance only" },
  { label: "Memory", value: "Too many system diagrams" },
];

export const ABOUT_FOCUS_AREAS: FocusArea[] = [
  {
    title: "Clean API Contracts",
    description:
      "Predictable REST, RPC, and webhook interfaces with strict validation, idempotency, and clear error responses.",
  },
  {
    title: "Data Integrity & Speed",
    description:
      "Thoughtful relational schemas, safe migrations, targeted indexes, and caching layers that keep latency low under load.",
  },
  {
    title: "Observable Production Systems",
    description:
      "Structured logs, metrics, graceful shutdowns, and pragmatic architecture that stays easy to debug at 2 AM.",
  },
];

export const CONTACT_LINKS: ContactLink[] = [
  { id: "tiktok", label: "TikTok", value: `@${SOCIAL.tiktok}`, href: TIKTOK_URL },
  { id: "instagram", label: "Instagram", value: `@${SOCIAL.instagram}`, href: INSTAGRAM_URL },
  { id: "email", label: "Email", value: SOCIAL.email, href: EMAIL_URL },
];

export const CONTACT_BRIEF_HINTS: string[] = [
  "What you are building or scaling right now",
  "Current tech stack, constraints, or pain points",
  "Rough target timeline and whether this is new build or refactor",
];
