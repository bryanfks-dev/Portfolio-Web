import CloudscaleLogo from '#lib/components/icons/cloudscale-logo.svelte';
import FincoreLogo from '#lib/components/icons/fincore-logo.svelte';
import PayrailLogo from '#lib/components/icons/payrail-logo.svelte';
import type {
  AboutFactItem,
  AboutStackItem,
  ExperienceItem,
} from '#lib/types/about';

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
  { id: 'location', label: 'Location', value: 'Jakarta, Indonesia' },
  {
    id: 'experience',
    label: 'Experience',
    value: '2+ years',
    tabular: true,
  },
  // {
  //   id: 'availability',
  //   label: 'Availability',
  //   value: 'Full-time / Advisory',
  //   highlight: true,
  // },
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

export const DETAILED_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'payrail',
    period: '2023 – Present',
    role: 'Senior Backend Engineer',
    company: 'Payrail Financial',
    logo: PayrailLogo,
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
    logo: CloudscaleLogo,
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
    logo: FincoreLogo,
    location: 'San Francisco',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
] as const;

export const RECENT_EXPERIENCE: readonly ExperienceItem[] =
  DETAILED_EXPERIENCE.slice(0, 3);
