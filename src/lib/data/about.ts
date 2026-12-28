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

export const RECENT_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'payrail',
    period: '2023 – Present',
    role: 'Senior Backend Engineer',
    company: 'Payrail Financial',
    summary:
      'Led core ledger settlement architecture and multi-region failover across Go and PostgreSQL.',
  },
  {
    id: 'cloudscale',
    period: '2020 – 2023',
    role: 'Systems Engineer',
    company: 'Cloudscale Telemetry',
    summary:
      'Built ClickHouse trace ingestion and Rust edge rate limiters serving 1.2B daily spans.',
  },
  {
    id: 'fincore',
    period: '2018 – 2020',
    role: 'Backend Engineer',
    company: 'FinCore Systems',
    summary:
      'Designed idempotent webhook delivery and ACH reconciliation pipelines in Go and Redis.',
  },
] as const;

export const ABOUT_CONTENT = {
  title: 'About my work & background.',
  lead: 'I build backend services that stay fast and predictable under load—from idempotent payment ledgers and event pipelines to storage engines that recover cleanly when networks partition.',
  philosophy:
    'I prefer straightforward, observable primitives—explicit state machines, well-indexed relational databases, and load-tested failure recovery—over unnecessary complexity.',
  experienceSubtitle:
    'Eight years building production backend services across fintech and cloud observability.',
  contactTitle: 'Get in touch',
  contactDescription:
    'Looking for a Staff or Senior Backend Engineer, or need architecture advisory on a high-throughput system? Send a note directly or copy my email below.',
} as const;

export const ABOUT_FACTS: readonly AboutFactItem[] = [
  { id: 'location', label: 'Location', value: 'Seattle, WA (PST)' },
  {
    id: 'experience',
    label: 'Experience',
    value: '8+ years backend',
    tabular: true,
  },
  {
    id: 'availability',
    label: 'Availability',
    value: 'Full-time / Advisory',
    highlight: true,
  },
] as const;

export const ABOUT_CORE_STACK: readonly AboutStackItem[] = [
  { id: 'languages', title: 'Languages', items: 'Go · Rust · SQL · Python' },
  {
    id: 'data',
    title: 'Data & Messaging',
    items: 'PostgreSQL · Kafka · ClickHouse · Redis',
  },
  {
    id: 'infra',
    title: 'Infrastructure',
    items: 'Kubernetes · gRPC · Terraform · OpenTelemetry',
  },
] as const;

export const DETAILED_EXPERIENCE: readonly DetailedExperienceItem[] = [
  {
    id: 'payrail',
    period: '2023 – Present',
    role: 'Senior Backend Engineer',
    company: 'Payrail Financial',
    location: 'Seattle',
    companyUrl: 'https://payrail.io',
    summary:
      'Architected the sharded double-entry ledger handling 42,000 events/sec in Go and PostgreSQL. Reduced settlement p99 latency from 140ms to 22ms and eliminated cross-region reconciliation drift.',
  },
  {
    id: 'cloudscale',
    period: '2020 – 2023',
    role: 'Systems Engineer',
    company: 'Cloudscale Telemetry',
    location: 'Remote',
    companyUrl: 'https://cloudscale.dev',
    summary:
      'Built the OpenTelemetry trace ingestion pipeline in Go and ClickHouse (1.2B spans/day), cutting storage costs by 61%. Authored the Rust edge rate limiter deployed across 18 POPs.',
  },
  {
    id: 'fincore',
    period: '2018 – 2020',
    role: 'Backend Engineer',
    company: 'FinCore Systems',
    location: 'San Francisco',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
] as const;
