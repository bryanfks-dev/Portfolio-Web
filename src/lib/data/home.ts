import portraitImage from "#lib/assets/engineer-portrait.jpg";
import ledgerflowImage from "#lib/assets/project-ledgerflow.jpg";
import edgelimitImage from "#lib/assets/project-edgelimit.jpg";
import logtailerImage from "#lib/assets/project-logtailer.jpg";
import vaultkeyImage from "#lib/assets/project-vaultkey.jpg";

export interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly mobileLabel?: string;
  readonly tabletLabel?: string;
  readonly href: string;
  readonly external?: boolean;
}

export type ProjectCategoryId = "all" | "apis" | "tools" | "infra";

export interface ProjectCategoryFilter {
  readonly id: ProjectCategoryId;
  readonly label: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly title: string;
  readonly stack: string;
  readonly year: string;
  readonly category: string;
  readonly filterCategory: Exclude<ProjectCategoryId, "all">;
  readonly summary: string;
  readonly notesBody: string;
  readonly notesMetrics: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly href: string;
}

export type SkillProficiency = "preferred" | "capable";

export interface SkillItem {
  readonly id: string;
  readonly name: string;
  readonly mobileName?: string;
  readonly iconSlug: string;
  readonly proficiency: SkillProficiency;
}

export interface SkillCategory {
  readonly id: string;
  readonly title: string;
  readonly skills: readonly SkillItem[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly summary: string;
}

export interface AboutFactItem {
  readonly id: string;
  readonly label: string;
  readonly value: string;
  readonly highlight?: boolean;
  readonly tabular?: boolean;
}

export interface AboutStackItem {
  readonly id: string;
  readonly title: string;
  readonly items: string;
}

export interface DetailedExperienceItem {
  readonly id: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly companyUrl?: string;
  readonly summary: string;
}

export interface SocialLinkItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly mono?: boolean;
}

export const SITE_PROFILE = {
  brand: "arjun.systems",
  name: "Arjun Nair",
  role: "Software Engineer",
  tagline: "Go · Rust · Distributed Systems",
  location: "Seattle, WA",
  specialty: "Backend & Distributed Systems",
  headlineHighlight: "Software engineer",
  headlineRest: "building reliable APIs and data systems.",
  bio: "I am Arjun Nair, a software engineer based in Seattle. I design and maintain high-throughput backend services, storage pipelines, and developer tools primarily in Go and Rust.",
  portrait: portraitImage,
  portraitAlt: "Portrait of Arjun Nair, Backend Software Engineer",
  email: "arjun@nair.systems",
  copyright: "© 2026 Arjun Nair. All rights reserved.",
  mobileCopyright: "© 2026 Arjun Nair",
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: "work", label: "Work", href: "/" },
  { id: "projects", label: "Projects", href: "/projects" },
  {
    id: "about",
    label: "About & Contact",
    tabletLabel: "About",
    mobileLabel: "About",
    href: "/about",
  },
  {
    id: "resume",
    label: "Resume",
    href: "/about#resume",
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { id: "github", label: "GitHub", href: "https://github.com", external: true },
  { id: "linkedin", label: "LinkedIn", href: "https://linkedin.com", external: true },
  { id: "email", label: "arjun@nair.systems", href: "mailto:arjun@nair.systems", mono: true },
] as const;

export const PROJECT_FILTERS: readonly ProjectCategoryFilter[] = [
  { id: "all", label: "All" },
  { id: "apis", label: "APIs & Services" },
  { id: "tools", label: "Developer Tools" },
  { id: "infra", label: "Infrastructure" },
] as const;

export const ALL_PROJECTS: readonly ProjectItem[] = [
  {
    id: "ledgerflow",
    title: "LedgerFlow API",
    stack: "Go · PostgreSQL · Kafka",
    year: "2024",
    category: "Open source",
    filterCategory: "apis",
    summary:
      "Double-entry transaction service with idempotent request keys, outbox event publishing, and automated balance checks.",
    notesBody:
      "Double-entry transaction service written in Go with PostgreSQL serializable transactions, idempotency keys, and an outbox worker publishing balance events to Kafka.",
    notesMetrics: "Stack: Go, PostgreSQL, Kafka  |  Test coverage: 94%  |  License: MIT",
    image: ledgerflowImage,
    imageAlt: "LedgerFlow API preview",
    href: "/projects#ledgerflow",
  },
  {
    id: "edgelimit",
    title: "EdgeLimit",
    stack: "Rust · Redis",
    year: "2024",
    category: "Library & CLI",
    filterCategory: "apis",
    summary:
      "Sliding-window rate limiter middleware with local token caching and periodic Redis sync so APIs stay protected during spikes.",
    notesBody:
      "Sliding-window rate limiter in Rust using lock-free atomic counters for fast local checks and periodic Redis synchronization across service instances.",
    notesMetrics: "Stack: Rust, Redis  |  Overhead: < 1ms local check  |  Includes: Library + CLI",
    image: edgelimitImage,
    imageAlt: "EdgeLimit preview",
    href: "/projects#edgelimit",
  },
  {
    id: "logtailer",
    title: "LogTailer",
    stack: "Go · ClickHouse",
    year: "2023",
    category: "Developer tool",
    filterCategory: "tools",
    summary:
      "Structured log collector and query CLI that batches JSON logs into ClickHouse for fast filtering during incident debugging.",
    notesBody:
      "Lightweight Go CLI and collector that tails structured JSON logs, batches them into ClickHouse, and lets you filter request traces directly from the terminal.",
    notesMetrics: "Stack: Go, ClickHouse  |  Batch flush: 500ms  |  Format: NDJSON",
    image: logtailerImage,
    imageAlt: "LogTailer preview",
    href: "/projects#logtailer",
  },
  {
    id: "vaultkey",
    title: "VaultKey Proxy",
    stack: "Rust · AWS KMS · mTLS",
    year: "2023",
    category: "Security sidecar",
    filterCategory: "infra",
    summary:
      "Envelope encryption sidecar that automates key rotation and caches data keys in locked memory pages.",
    notesBody:
      "mTLS sidecar in Rust that caches decrypted data-encryption keys in mlock()-protected memory with automatic 24-hour key rotation.",
    notesMetrics: "Stack: Rust, AWS KMS, mTLS  |  Decrypt latency: 0.4ms  |  Zero disk persistence",
    image: vaultkeyImage,
    imageAlt: "VaultKey KMS Proxy preview",
    href: "/projects#vaultkey",
  },
  {
    id: "schemadiff",
    title: "SchemaDiff CLI",
    stack: "Go · PostgreSQL",
    year: "2022",
    category: "Open source",
    filterCategory: "tools",
    summary:
      "Migration linter that flags table-locking DDL statements in CI before PostgreSQL schema changes hit production.",
    notesBody:
      "Static SQL migration analyzer for PostgreSQL that catches full-table rewrites, missing concurrent index flags, and lock timeouts in CI.",
    notesMetrics:
      "Stack: Go, PostgreSQL  |  Rules: 18 lock checks  |  Output: JSON / GitHub Actions",
    image: ledgerflowImage,
    imageAlt: "SchemaDiff CLI preview",
    href: "/projects#schemadiff",
  },
  {
    id: "queuewatch",
    title: "QueueWatch",
    stack: "Go · Kafka · OpenTelemetry",
    year: "2022",
    category: "Observability",
    filterCategory: "infra",
    summary:
      "Consumer-lag exporter and dead-letter replay utility for Kafka topic partitions with Prometheus metrics.",
    notesBody:
      "Kafka consumer lag monitor and dead-letter replay CLI exporting partition offsets to Prometheus and OpenTelemetry.",
    notesMetrics: "Stack: Go, Kafka, OpenTelemetry  |  Poll interval: 5s  |  License: Apache-2.0",
    image: edgelimitImage,
    imageAlt: "QueueWatch preview",
    href: "/projects#queuewatch",
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = ALL_PROJECTS.slice(0, 3);

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "languages",
    title: "Languages & Runtimes",
    skills: [
      { id: "go", name: "Go", iconSlug: "go", proficiency: "preferred" },
      { id: "rust", name: "Rust", iconSlug: "rust", proficiency: "preferred" },
      { id: "python", name: "Python", iconSlug: "python", proficiency: "capable" },
      { id: "sqlite", name: "SQL / SQLite", iconSlug: "sqlite", proficiency: "preferred" },
    ],
  },
  {
    id: "data",
    title: "Data & Storage",
    skills: [
      { id: "postgresql", name: "PostgreSQL", iconSlug: "postgresql", proficiency: "preferred" },
      { id: "clickhouse", name: "ClickHouse", iconSlug: "clickhouse", proficiency: "preferred" },
      { id: "redis", name: "Redis", iconSlug: "redis", proficiency: "preferred" },
      { id: "rocksdb", name: "RocksDB", iconSlug: "rocksdb", proficiency: "capable" },
    ],
  },
  {
    id: "apis",
    title: "APIs & Messaging",
    skills: [
      {
        id: "kafka",
        name: "Apache Kafka",
        mobileName: "Kafka",
        iconSlug: "apachekafka",
        proficiency: "preferred",
      },
      {
        id: "openapi",
        name: "OpenAPI / REST",
        mobileName: "OpenAPI",
        iconSlug: "openapiinitiative",
        proficiency: "preferred",
      },
      { id: "envoy", name: "Envoy / gRPC", iconSlug: "envoyproxy", proficiency: "capable" },
      { id: "rabbitmq", name: "RabbitMQ", iconSlug: "rabbitmq", proficiency: "capable" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Observability",
    skills: [
      { id: "kubernetes", name: "Kubernetes", iconSlug: "kubernetes", proficiency: "preferred" },
      { id: "docker", name: "Docker", iconSlug: "docker", proficiency: "preferred" },
      { id: "terraform", name: "Terraform", iconSlug: "terraform", proficiency: "capable" },
      {
        id: "opentelemetry",
        name: "OpenTelemetry",
        iconSlug: "opentelemetry",
        proficiency: "preferred",
      },
    ],
  },
] as const;

export const RECENT_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: "payrail",
    period: "2023 – Present",
    role: "Senior Backend Engineer",
    company: "Payrail Financial",
    summary:
      "Led core ledger settlement architecture and multi-region failover across Go and PostgreSQL.",
  },
  {
    id: "cloudscale",
    period: "2020 – 2023",
    role: "Systems Engineer",
    company: "Cloudscale Telemetry",
    summary:
      "Built ClickHouse trace ingestion and Rust edge rate limiters serving 1.2B daily spans.",
  },
  {
    id: "fincore",
    period: "2018 – 2020",
    role: "Backend Engineer",
    company: "FinCore Systems",
    summary:
      "Designed idempotent webhook delivery and ACH reconciliation pipelines in Go and Redis.",
  },
] as const;

export const ABOUT_CONTENT = {
  title: "About my work & background.",
  lead: "I build backend services that stay fast and predictable under load—from idempotent payment ledgers and event pipelines to storage engines that recover cleanly when networks partition.",
  philosophy:
    "I prefer straightforward, observable primitives—explicit state machines, well-indexed relational databases, and load-tested failure recovery—over unnecessary complexity.",
  experienceSubtitle:
    "Eight years building production backend services across fintech and cloud observability.",
  contactTitle: "Get in touch",
  contactDescription:
    "Looking for a Staff or Senior Backend Engineer, or need architecture advisory on a high-throughput system? Send a note directly or copy my email below.",
} as const;

export const ABOUT_FACTS: readonly AboutFactItem[] = [
  { id: "location", label: "Location", value: "Seattle, WA (PST)" },
  { id: "experience", label: "Experience", value: "8+ years backend", tabular: true },
  { id: "availability", label: "Availability", value: "Full-time / Advisory", highlight: true },
] as const;

export const ABOUT_CORE_STACK: readonly AboutStackItem[] = [
  { id: "languages", title: "Languages", items: "Go · Rust · SQL · Python" },
  {
    id: "data",
    title: "Data & Messaging",
    items: "PostgreSQL · Kafka · ClickHouse · Redis",
  },
  {
    id: "infra",
    title: "Infrastructure",
    items: "Kubernetes · gRPC · Terraform · OpenTelemetry",
  },
] as const;

export const DETAILED_EXPERIENCE: readonly DetailedExperienceItem[] = [
  {
    id: "payrail",
    period: "2023 – Present",
    role: "Senior Backend Engineer",
    company: "Payrail Financial",
    location: "Seattle",
    companyUrl: "https://payrail.io",
    summary:
      "Architected the sharded double-entry ledger handling 42,000 events/sec in Go and PostgreSQL. Reduced settlement p99 latency from 140ms to 22ms and eliminated cross-region reconciliation drift.",
  },
  {
    id: "cloudscale",
    period: "2020 – 2023",
    role: "Systems Engineer",
    company: "Cloudscale Telemetry",
    location: "Remote",
    companyUrl: "https://cloudscale.dev",
    summary:
      "Built the OpenTelemetry trace ingestion pipeline in Go and ClickHouse (1.2B spans/day), cutting storage costs by 61%. Authored the Rust edge rate limiter deployed across 18 POPs.",
  },
  {
    id: "fincore",
    period: "2018 – 2020",
    role: "Backend Engineer",
    company: "FinCore Systems",
    location: "San Francisco",
    summary:
      "Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.",
  },
] as const;
