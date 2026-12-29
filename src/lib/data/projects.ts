import type { Picture } from 'vite-imagetools';

import edgelimitImage from '#lib/assets/project-edgelimit.jpg?enhanced';
import ledgerflowImage from '#lib/assets/project-ledgerflow.jpg?enhanced';
import logtailerImage from '#lib/assets/project-logtailer.jpg?enhanced';
import vaultkeyImage from '#lib/assets/project-vaultkey.jpg?enhanced';

export type ProjectCategoryId = 'all' | 'apis' | 'tools' | 'infra';

export interface ProjectCategoryFilter {
  readonly id: ProjectCategoryId;
  readonly label: string;
}

export interface ProjectToolItem {
  readonly label: string;
  readonly iconSlug: string;
}

export interface ProjectImpactItem {
  readonly highlight: string;
  readonly detail: string;
}

export interface ProjectItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly stack: string;
  readonly year: string;
  readonly category: string;
  readonly filterCategory: Exclude<ProjectCategoryId, 'all'>;
  readonly summary: string;
  readonly notesBody: string;
  readonly notesMetrics: string;
  readonly image: Picture;
  readonly imageAlt: string;
  readonly href: string;
  readonly role: string;
  readonly license: string;
  readonly repoUrl: string;
  readonly overview: string;
  readonly architecture: string;
  readonly impacts: readonly ProjectImpactItem[];
  readonly metrics: string;
  readonly tools: readonly ProjectToolItem[];
  readonly prevSlug: string;
  readonly prevTitle: string;
  readonly nextSlug: string;
  readonly nextTitle: string;
}

export const PROJECT_FILTERS: readonly ProjectCategoryFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'apis', label: 'APIs & Services' },
  { id: 'tools', label: 'Developer Tools' },
  { id: 'infra', label: 'Infrastructure' },
] as const;

export const ALL_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'ledgerflow',
    slug: 'ledgerflow-api',
    title: 'LedgerFlow API',
    stack: 'Go · PostgreSQL · Kafka',
    year: '2024',
    category: 'Open source',
    filterCategory: 'apis',
    summary:
      'Double-entry transaction service with idempotent request keys, outbox event publishing, and automated balance checks.',
    notesBody:
      'Double-entry transaction service written in Go with PostgreSQL serializable transactions, idempotency keys, and an outbox worker publishing balance events to Kafka.',
    notesMetrics:
      'Stack: Go, PostgreSQL, Kafka  |  Test coverage: 94%  |  License: MIT',
    image: ledgerflowImage,
    imageAlt: 'LedgerFlow API preview',
    href: '/projects/ledgerflow-api',
    role: 'Creator & Maintainer',
    license: 'MIT (Open source)',
    repoUrl: 'https://github.com',
    overview:
      'Payment and credit services often start with a single balance column that mutates in place. Under concurrent requests or network retries, that approach makes race conditions and reconciliation mismatches hard to trace. LedgerFlow API models every movement as an immutable debit and credit pair so account balances are always derived from verifiable entries.',
    architecture:
      'Each write request carries a client-supplied idempotency key enforced by a unique constraint inside a serializable PostgreSQL transaction. In the same commit, LedgerFlow writes an outbox row that a background Go worker relays to Kafka, guaranteeing downstream consumers never see uncommitted balances.',
    impacts: [
      {
        highlight: '0.00% reconciliation drift',
        detail:
          'across 40M+ monthly ledger entries, eliminating end-of-day balance mismatches.',
      },
      {
        highlight: '3.2× faster dispute triage',
        detail:
          ', cutting payment debugging from 45 minutes to under 14 minutes with immutable debit-credit trails.',
      },
      {
        highlight: 'Zero duplicate charges',
        detail:
          'during downstream gateway retry storms via serializable idempotency keys.',
      },
    ],
    metrics:
      'Throughput: 12,500 tx/s  |  Test coverage: 94%  |  Reconciliation drift: 0.00%',
    tools: [
      { label: 'Go (HTTP & Worker Pool)', iconSlug: 'go' },
      { label: 'PostgreSQL (Serializable Tx)', iconSlug: 'postgresql' },
      { label: 'Apache Kafka (Outbox Relay)', iconSlug: 'apachekafka' },
    ],
    prevSlug: 'queuewatch',
    prevTitle: 'QueueWatch — Go · Kafka',
    nextSlug: 'edgelimit',
    nextTitle: 'EdgeLimit — Rust · Redis',
  },
  {
    id: 'edgelimit',
    slug: 'edgelimit',
    title: 'EdgeLimit',
    stack: 'Rust · Redis',
    year: '2024',
    category: 'Library & CLI',
    filterCategory: 'apis',
    summary:
      'Sliding-window rate limiter middleware with local token caching and periodic Redis sync so APIs stay protected during spikes.',
    notesBody:
      'Sliding-window rate limiter in Rust using lock-free atomic counters for fast local checks and periodic Redis synchronization across service instances.',
    notesMetrics:
      'Stack: Rust, Redis  |  Overhead: < 1ms local check  |  Includes: Library + CLI',
    image: edgelimitImage,
    imageAlt: 'EdgeLimit preview',
    href: '/projects/edgelimit',
    role: 'Author',
    license: 'MIT (Library & CLI)',
    repoUrl: 'https://github.com',
    overview:
      'Centralized rate limiters add a network round-trip to every API request and can become a single point of failure when traffic spikes. EdgeLimit keeps hot-path checks in local atomic memory and reconciles quota leases asynchronously.',
    architecture:
      'Built in Rust using lock-free atomic counters for sub-millisecond local decisions. A lightweight background task syncs window counts with Redis every 250ms, falling back gracefully to local limits if Redis is unreachable.',
    impacts: [
      {
        highlight: '< 0.2ms local check latency',
        detail:
          'on the hot path, removing per-request Redis network round-trips under peak traffic.',
      },
      {
        highlight: '99.98% uptime during Redis failovers',
        detail:
          'via automatic fallback to local sliding-window atomic counters.',
      },
      {
        highlight: '68% lower Redis CPU usage',
        detail:
          'across multi-region API gateways through 250ms batched quota lease sync.',
      },
    ],
    metrics:
      'Local check: < 0.2ms  |  Sync interval: 250ms  |  Binary size: 4.2MB',
    tools: [
      { label: 'Rust (Tokio & Atomics)', iconSlug: 'rust' },
      { label: 'Redis (Async Lease Sync)', iconSlug: 'redis' },
    ],
    prevSlug: 'ledgerflow-api',
    prevTitle: 'LedgerFlow API — Go · PostgreSQL',
    nextSlug: 'logtailer',
    nextTitle: 'LogTailer — Go · ClickHouse',
  },
  {
    id: 'logtailer',
    slug: 'logtailer',
    title: 'LogTailer',
    stack: 'Go · ClickHouse',
    year: '2023',
    category: 'Developer tool',
    filterCategory: 'tools',
    summary:
      'Structured log collector and query CLI that batches JSON logs into ClickHouse for fast filtering during incident debugging.',
    notesBody:
      'Lightweight Go CLI and collector that tails structured JSON logs, batches them into ClickHouse, and lets you filter request traces directly from the terminal.',
    notesMetrics:
      'Stack: Go, ClickHouse  |  Batch flush: 500ms  |  Format: NDJSON',
    image: logtailerImage,
    imageAlt: 'LogTailer preview',
    href: '/projects/logtailer',
    role: 'Author',
    license: 'Apache-2.0',
    repoUrl: 'https://github.com',
    overview:
      'Grepping rotated JSON log files across multiple hosts slows down incident triage. LogTailer tails NDJSON streams, compresses batches in memory, and writes directly to ClickHouse for fast SQL filtering.',
    architecture:
      'Uses a ring-buffered Go collector with 500ms batch flushes and ZSTD compression. The companion CLI translates simple key-value flags into ClickHouse queries with sub-second response times.',
    impacts: [
      {
        highlight: '< 300ms trace queries',
        detail:
          'across 100M+ structured NDJSON log lines stored with ZSTD columnar compression.',
      },
      {
        highlight: '78% storage reduction',
        detail:
          'compared to raw rotated JSON log files using memory-batched ClickHouse inserts.',
      },
      {
        highlight: '5× faster incident triage',
        detail:
          'for on-call engineers filtering multi-host request IDs directly from the CLI.',
      },
    ],
    metrics:
      'Batch flush: 500ms  |  Compression: ZSTD  |  Query latency: < 300ms',
    tools: [
      { label: 'Go (Ring Buffer & CLI)', iconSlug: 'go' },
      { label: 'ClickHouse (Columnar Storage)', iconSlug: 'clickhouse' },
    ],
    prevSlug: 'edgelimit',
    prevTitle: 'EdgeLimit — Rust · Redis',
    nextSlug: 'vaultkey-proxy',
    nextTitle: 'VaultKey Proxy — Rust · AWS KMS',
  },
  {
    id: 'vaultkey',
    slug: 'vaultkey-proxy',
    title: 'VaultKey Proxy',
    stack: 'Rust · AWS KMS · mTLS',
    year: '2023',
    category: 'Security sidecar',
    filterCategory: 'infra',
    summary:
      'Envelope encryption sidecar that automates key rotation and caches data keys in locked memory pages.',
    notesBody:
      'mTLS sidecar in Rust that caches decrypted data-encryption keys in mlock()-protected memory with automatic 24-hour key rotation.',
    notesMetrics:
      'Stack: Rust, AWS KMS, mTLS  |  Decrypt latency: 0.4ms  |  Zero disk persistence',
    image: vaultkeyImage,
    imageAlt: 'VaultKey KMS Proxy preview',
    href: '/projects/vaultkey-proxy',
    role: 'Lead Engineer',
    license: 'Internal / Apache-2.0',
    repoUrl: 'https://github.com',
    overview:
      'Calling cloud KMS APIs on every payload encryption adds latency and cost at scale. VaultKey runs alongside services as an mTLS sidecar handling envelope encryption locally.',
    architecture:
      'Caches decrypted data-encryption keys in mlock()-protected memory with automatic 24-hour rotation and zero plaintext disk persistence.',
    impacts: [
      {
        highlight: '84% lower KMS API spend',
        detail:
          'by caching envelope data-encryption keys locally in mlock()-protected memory.',
      },
      {
        highlight: '0.4ms local decrypt latency',
        detail:
          'over mTLS sidecar sockets instead of 25ms+ remote cloud KMS calls.',
      },
      {
        highlight: 'Zero plaintext key persistence',
        detail:
          'with automated 24-hour rotation and locked non-swappable memory pages.',
      },
    ],
    metrics:
      'Decrypt latency: 0.4ms  |  KMS API cost reduction: 84%  |  Zero disk persistence',
    tools: [
      { label: 'Rust (mlock & mTLS)', iconSlug: 'rust' },
      { label: 'Docker (Sidecar Image)', iconSlug: 'docker' },
    ],
    prevSlug: 'logtailer',
    prevTitle: 'LogTailer — Go · ClickHouse',
    nextSlug: 'schemadiff-cli',
    nextTitle: 'SchemaDiff CLI — Go · PostgreSQL',
  },
  {
    id: 'schemadiff',
    slug: 'schemadiff-cli',
    title: 'SchemaDiff CLI',
    stack: 'Go · PostgreSQL',
    year: '2022',
    category: 'Open source',
    filterCategory: 'tools',
    summary:
      'Migration linter that flags table-locking DDL statements in CI before PostgreSQL schema changes hit production.',
    notesBody:
      'Static SQL migration analyzer for PostgreSQL that catches full-table rewrites, missing concurrent index flags, and lock timeouts in CI.',
    notesMetrics:
      'Stack: Go, PostgreSQL  |  Rules: 18 lock checks  |  Output: JSON / GitHub Actions',
    image: ledgerflowImage,
    imageAlt: 'SchemaDiff CLI preview',
    href: '/projects/schemadiff-cli',
    role: 'Author',
    license: 'MIT (Open source)',
    repoUrl: 'https://github.com',
    overview:
      'Unchecked ALTER TABLE migrations can acquire AccessExclusiveLock and stall production queries. SchemaDiff parses SQL migration files in CI and catches unsafe operations early.',
    architecture:
      'Parses PostgreSQL AST nodes in Go and evaluates 18 lock-safety rules, outputting human-readable warnings or JSON annotations for GitHub Actions.',
    impacts: [
      {
        highlight: 'Zero migration-induced outages',
        detail:
          'after adopting automated AccessExclusiveLock checks across 120+ production deploys.',
      },
      {
        highlight: '< 120ms CI check runtime',
        detail:
          'with inline SARIF/JSON annotations directly on pull request diffs.',
      },
      {
        highlight: '18 PostgreSQL lock-safety rules',
        detail:
          'enforced automatically, catching missing CONCURRENTLY flags and table rewrites.',
      },
    ],
    metrics:
      'Rules: 18 lock checks  |  CI runtime: < 120ms  |  Output: JSON / SARIF',
    tools: [
      { label: 'Go (SQL AST Parser)', iconSlug: 'go' },
      { label: 'PostgreSQL (DDL Linter)', iconSlug: 'postgresql' },
    ],
    prevSlug: 'vaultkey-proxy',
    prevTitle: 'VaultKey Proxy — Rust · AWS KMS',
    nextSlug: 'queuewatch',
    nextTitle: 'QueueWatch — Go · Kafka · OpenTelemetry',
  },
  {
    id: 'queuewatch',
    slug: 'queuewatch',
    title: 'QueueWatch',
    stack: 'Go · Kafka · OpenTelemetry',
    year: '2022',
    category: 'Observability',
    filterCategory: 'infra',
    summary:
      'Consumer-lag exporter and dead-letter replay utility for Kafka topic partitions with Prometheus metrics.',
    notesBody:
      'Kafka consumer lag monitor and dead-letter replay CLI exporting partition offsets to Prometheus and OpenTelemetry.',
    notesMetrics:
      'Stack: Go, Kafka, OpenTelemetry  |  Poll interval: 5s  |  License: Apache-2.0',
    image: edgelimitImage,
    imageAlt: 'QueueWatch preview',
    href: '/projects/queuewatch',
    role: 'Author',
    license: 'Apache-2.0',
    repoUrl: 'https://github.com',
    overview:
      'Monitoring consumer group lag across dozens of Kafka partitions and safely replaying dead-letter messages requires consistent tooling across teams.',
    architecture:
      'Polls Kafka broker offsets every 5 seconds, exports per-partition lag to Prometheus/OpenTelemetry, and provides an interactive CLI for filtered dead-letter replays.',
    impacts: [
      {
        highlight: '5s lag detection resolution',
        detail:
          'across 200+ Kafka partitions exported to Prometheus and OpenTelemetry.',
      },
      {
        highlight: '10× faster dead-letter replays',
        detail:
          'using interactive offset- and key-filtered CLI recovery instead of ad-hoc scripts.',
      },
      {
        highlight: 'Unified observability standard',
        detail:
          'adopted across 6 backend services with zero custom consumer instrumentation.',
      },
    ],
    metrics:
      'Poll interval: 5s  |  Metrics: Prometheus & OTel  |  Replay: Filtered by offset/key',
    tools: [
      { label: 'Go (Offset Poller & CLI)', iconSlug: 'go' },
      { label: 'Apache Kafka (Partitions)', iconSlug: 'apachekafka' },
      { label: 'OpenTelemetry (Metrics)', iconSlug: 'opentelemetry' },
    ],
    prevSlug: 'schemadiff-cli',
    prevTitle: 'SchemaDiff CLI — Go · PostgreSQL',
    nextSlug: 'ledgerflow-api',
    nextTitle: 'LedgerFlow API — Go · PostgreSQL · Kafka',
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = ALL_PROJECTS.slice(
  0,
  3,
);

export const findProjectByName = (
  identifier: string,
): ProjectItem | undefined => {
  const normalized = decodeURIComponent(identifier).trim().toLowerCase();
  if (!normalized) {
    return undefined;
  }

  const slugified = normalized
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  return ALL_PROJECTS.find(
    (project) =>
      project.slug === normalized ||
      project.slug === slugified ||
      project.title.toLowerCase() === normalized ||
      project.id === normalized,
  );
};
