import pharosLogo from '#lib/assets/companies/pharos-logo.svg?enhanced';
import shundaLogo from '#lib/assets/companies/shunda-logo.png?enhanced';
import infologLogo from '#lib/assets/companies/infolog-logo.png?enhanced';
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
  {
    id: 'happy-clients',
    label: 'Happy clients',
    value: '2 clients',
  },
  // {
  //   id: 'availability',
  //   label: 'Availability',
  //   value: 'Full-time / Advisory',
  //   highlight: true,
  // },
] as const;

export const ABOUT_CORE_STACK: readonly AboutStackItem[] = [
  { id: 'languages', title: 'Languages', items: 'Go · TS · Python · SQL' },
  {
    id: 'data',
    title: 'Data & Messaging',
    items: 'PostgreSQL · Redis',
  },
  {
    id: 'infra',
    title: 'Infrastructure',
    items: 'Kubernetes',
  },
] as const;

export const DETAILED_EXPERIENCE: readonly ExperienceItem[] = [
  {
    id: 'infolog',
    period: '2027 – Present',
    role: 'Support Software Engineer',
    company: 'Infolog',
    companyUrl: 'https://www.infolog.com.vn',
    logo: infologLogo,
    location: 'Indonesia',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
  {
    id: 'shunda',
    period: '2026',
    role: 'Software Engineer Freelance',
    company: 'Shunda Flavor Nusantara',
    companyUrl: 'https://shundafood.id',
    logo: shundaLogo,
    location: 'Indonesia',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
  {
    id: 'pharos-2',
    period: '2026 – 2027',
    role: 'Software Engineer',
    company: 'Pharos Indonesia',
    companyUrl: 'https://www.pharos.co.id',
    logo: pharosLogo,
    location: 'Indonesia',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
  {
    id: 'pharos-1',
    period: '2025 – 2026',
    role: 'Software Engineer Intern',
    company: 'Pharos Indonesia',
    companyUrl: 'https://www.pharos.co.id',
    logo: pharosLogo,
    location: 'Indonesia',
    summary:
      'Developed idempotent webhook delivery workers with exponential backoff and dead-letter replay tooling in Go and Redis, supporting 300+ enterprise banking integrations.',
  },
] as const;

export const INITIAL_VISIBLE_EXPERIENCE_COUNT = 3;

export const RECENT_EXPERIENCE: readonly ExperienceItem[] =
  DETAILED_EXPERIENCE.slice(0, INITIAL_VISIBLE_EXPERIENCE_COUNT);
