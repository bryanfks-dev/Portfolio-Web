import AngularLogo from '#lib/components/icons/angular-logo.svelte';
import AnsibleLogo from '#lib/components/icons/ansible-logo.svelte';
import BashLogo from '#lib/components/icons/bash-logo.svelte';
import ChiLogo from '#lib/components/icons/chi-logo.svelte';
import DockerLogo from '#lib/components/icons/docker-logo.svelte';
import DotnetLogo from '#lib/components/icons/dotnet-logo.svelte';
import EchoLogo from '#lib/components/icons/echo-logo.svelte';
import FastapiLogo from '#lib/components/icons/fastapi-logo.svelte';
import FlutterLogo from '#lib/components/icons/flutter-logo.svelte';
import GcpLogo from '#lib/components/icons/gcp-logo.svelte';
import GitLogo from '#lib/components/icons/git-logo.svelte';
import GitlabLogo from '#lib/components/icons/gitlab-logo.svelte';
import GoLogo from '#lib/components/icons/go-logo.svelte';
import HelmLogo from '#lib/components/icons/helm-logo.svelte';
import JenkinsLogo from '#lib/components/icons/jenkins-logo.svelte';
import KafkaLogo from '#lib/components/icons/kafka-logo.svelte';
import KomodoLogo from '#lib/components/icons/komodo-logo.svelte';
import KubernetesLogo from '#lib/components/icons/kubernetes-logo.svelte';
import LaravelLogo from '#lib/components/icons/laravel-logo.svelte';
import LinuxLogo from '#lib/components/icons/linux-logo.svelte';
import MongodbLogo from '#lib/components/icons/mongodb-logo.svelte';
import MysqlLogo from '#lib/components/icons/mysql-logo.svelte';
import NextjsLogo from '#lib/components/icons/nextjs-logo.svelte';
import NginxLogo from '#lib/components/icons/nginx-logo.svelte';
import OpenapiLogo from '#lib/components/icons/openapi-logo.svelte';
import PostgresqlLogo from '#lib/components/icons/postgresql-logo.svelte';
import ProxmoxLogo from '#lib/components/icons/proxmox-logo.svelte';
import PythonLogo from '#lib/components/icons/python-logo.svelte';
import RedisLogo from '#lib/components/icons/redis-logo.svelte';
import SentryLogo from '#lib/components/icons/sentry-logo.svelte';
import SocketioLogo from '#lib/components/icons/socketio-logo.svelte';
import SpringbootLogo from '#lib/components/icons/springboot-logo.svelte';
import SqliteLogo from '#lib/components/icons/sqlite-logo.svelte';
import SveltekitLogo from '#lib/components/icons/sveltekit-logo.svelte';
import TailscaleLogo from '#lib/components/icons/tailscale-logo.svelte';
import TailwindcssLogo from '#lib/components/icons/tailwindcss-logo.svelte';
import TypescriptLogo from '#lib/components/icons/typescript-logo.svelte';
import VaultLogo from '#lib/components/icons/vault-logo.svelte';
import type { SkillCategory } from '#lib/types/skills';

export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: 'languages',
    title: 'Languages & Frameworks',
    skills: [
      { id: 'go', name: 'Go', icon: GoLogo, proficiency: 'preferred' },
      { id: 'echo', name: 'Echo', icon: EchoLogo, proficiency: 'preferred' },
      { id: 'chi', name: 'Chi', icon: ChiLogo, proficiency: 'capable' },
      {
        id: 'typescript',
        name: 'TypeScript',
        icon: TypescriptLogo,
        proficiency: 'capable',
      },
      {
        id: 'sveltekit',
        name: 'SvelteKit',
        icon: SveltekitLogo,
        proficiency: 'preferred',
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        icon: NextjsLogo,
        proficiency: 'capable',
      },
      {
        id: 'tailwindcss',
        name: 'Tailwind CSS',
        icon: TailwindcssLogo,
        proficiency: 'preferred',
      },
      {
        id: 'python',
        name: 'Python',
        icon: PythonLogo,
        proficiency: 'capable',
      },
      {
        id: 'fastapi',
        name: 'FastAPI',
        icon: FastapiLogo,
        proficiency: 'capable',
      },
      {
        id: 'springboot',
        name: 'Spring Boot',
        icon: SpringbootLogo,
        proficiency: 'capable',
      },
      {
        id: 'flutter',
        name: 'Flutter',
        icon: FlutterLogo,
        proficiency: 'preferred',
      },
      {
        id: 'dotnet',
        name: '.NET',
        icon: DotnetLogo,
        proficiency: 'capable',
      },
      {
        id: 'angular',
        name: 'Angular',
        icon: AngularLogo,
        proficiency: 'capable',
      },
      {
        id: 'laravel',
        name: 'Laravel',
        icon: LaravelLogo,
        proficiency: 'capable',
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
        icon: PostgresqlLogo,
        proficiency: 'preferred',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        icon: MysqlLogo,
        proficiency: 'capable',
      },
      {
        id: 'sqlite',
        name: 'SQLite',
        icon: SqliteLogo,
        proficiency: 'capable',
      },
      {
        id: 'redis',
        name: 'Redis',
        icon: RedisLogo,
        proficiency: 'preferred',
      },
      {
        id: 'mongodb',
        name: 'MongoDB',
        icon: MongodbLogo,
        proficiency: 'capable',
      },
    ],
  },
  {
    id: 'apis',
    title: 'APIs & Messaging',
    skills: [
      {
        id: 'openapi',
        name: 'OpenAPI / REST',
        mobileName: 'OpenAPI',
        icon: OpenapiLogo,
        proficiency: 'preferred',
      },
      {
        id: 'socketio',
        name: 'Socket.IO',
        icon: SocketioLogo,
        proficiency: 'capable',
      },
      // {
      //   id: 'kafka',
      //   name: 'Apache Kafka',
      //   mobileName: 'Kafka',
      //   icon: KafkaLogo,
      //   proficiency: 'capable',
      // },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud, Infra & Observability',
    skills: [
      {
        id: 'kubernetes',
        name: 'Kubernetes',
        icon: KubernetesLogo,
        proficiency: 'preferred',
      },
      {
        id: 'docker',
        name: 'Docker',
        icon: DockerLogo,
        proficiency: 'preferred',
      },
      {
        id: 'sentry',
        name: 'Sentry',
        icon: SentryLogo,
        proficiency: 'preferred',
      },
      {
        id: 'gcp',
        name: 'GCP',
        icon: GcpLogo,
        proficiency: 'capable',
      },
      {
        id: 'vault',
        name: 'Vault',
        icon: VaultLogo,
        proficiency: 'capable',
      },
      {
        id: 'proxmox',
        name: 'Proxmox',
        icon: ProxmoxLogo,
        proficiency: 'capable',
      },
      {
        id: 'nginx',
        name: 'Nginx',
        icon: NginxLogo,
        proficiency: 'preferred',
      },
      {
        id: 'tailscale',
        name: 'Tailscale',
        icon: TailscaleLogo,
        proficiency: 'capable',
      },
      {
        id: 'komodo',
        name: 'Komodo',
        icon: KomodoLogo,
        proficiency: 'capable',
      },
    ],
  },
  {
    id: 'automation',
    title: 'CI/CD & Automation',
    skills: [
      {
        id: 'gitlab',
        name: 'GitLab CI',
        icon: GitlabLogo,
        proficiency: 'preferred',
      },
      {
        id: 'jenkins',
        name: 'Jenkins',
        icon: JenkinsLogo,
        proficiency: 'capable',
      },
      {
        id: 'ansible',
        name: 'Ansible',
        icon: AnsibleLogo,
        proficiency: 'capable',
      },
      {
        id: 'helm',
        name: 'Helm',
        icon: HelmLogo,
        proficiency: 'capable',
      },
    ],
  },
  {
    id: 'tooling',
    title: 'Developer Tooling',
    skills: [
      {
        id: 'git',
        name: 'Git',
        icon: GitLogo,
        proficiency: 'preferred',
      },
      {
        id: 'linux',
        name: 'Linux',
        icon: LinuxLogo,
        proficiency: 'preferred',
      },
      {
        id: 'bash',
        name: 'Bash',
        icon: BashLogo,
        proficiency: 'preferred',
      },
    ],
  },
] as const;
