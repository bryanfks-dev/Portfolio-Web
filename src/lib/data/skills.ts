export type SkillProficiency = 'preferred' | 'capable';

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

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Runtimes',
    skills: [
      { id: 'go', name: 'Go', iconSlug: 'go', proficiency: 'preferred' },
      { id: 'rust', name: 'Rust', iconSlug: 'rust', proficiency: 'preferred' },
      {
        id: 'python',
        name: 'Python',
        iconSlug: 'python',
        proficiency: 'capable',
      },
      {
        id: 'sqlite',
        name: 'SQL / SQLite',
        iconSlug: 'sqlite',
        proficiency: 'preferred',
      },
    ],
  },
  {
    id: 'data',
    title: 'Data & Storage',
    skills: [
      {
        id: 'postgresql',
        name: 'PostgreSQL',
        iconSlug: 'postgresql',
        proficiency: 'preferred',
      },
      {
        id: 'clickhouse',
        name: 'ClickHouse',
        iconSlug: 'clickhouse',
        proficiency: 'preferred',
      },
      {
        id: 'redis',
        name: 'Redis',
        iconSlug: 'redis',
        proficiency: 'preferred',
      },
      {
        id: 'rocksdb',
        name: 'RocksDB',
        iconSlug: 'rocksdb',
        proficiency: 'capable',
      },
    ],
  },
  {
    id: 'apis',
    title: 'APIs & Messaging',
    skills: [
      {
        id: 'kafka',
        name: 'Apache Kafka',
        mobileName: 'Kafka',
        iconSlug: 'apachekafka',
        proficiency: 'preferred',
      },
      {
        id: 'openapi',
        name: 'OpenAPI / REST',
        mobileName: 'OpenAPI',
        iconSlug: 'openapiinitiative',
        proficiency: 'preferred',
      },
      {
        id: 'envoy',
        name: 'Envoy / gRPC',
        iconSlug: 'envoyproxy',
        proficiency: 'capable',
      },
      {
        id: 'rabbitmq',
        name: 'RabbitMQ',
        iconSlug: 'rabbitmq',
        proficiency: 'capable',
      },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Observability',
    skills: [
      {
        id: 'kubernetes',
        name: 'Kubernetes',
        iconSlug: 'kubernetes',
        proficiency: 'preferred',
      },
      {
        id: 'docker',
        name: 'Docker',
        iconSlug: 'docker',
        proficiency: 'preferred',
      },
      {
        id: 'terraform',
        name: 'Terraform',
        iconSlug: 'terraform',
        proficiency: 'capable',
      },
      {
        id: 'opentelemetry',
        name: 'OpenTelemetry',
        iconSlug: 'opentelemetry',
        proficiency: 'preferred',
      },
    ],
  },
] as const;
