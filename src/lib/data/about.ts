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
  experienceTitleHighlight: 'Experience',
  experienceTitleSuffix: '& Resume',
  experienceSubtitle:
    '2+ years building production systems, APIs, and infrastructure across healthcare, retail, and enterprise.',
  printableResumeLabel: 'View printable resume',
  seeMoreLabel: 'Show more',
  showLessLabel: 'Show less',
  contactTitle: 'Get in touch',
  contactDescription:
    'Have a architectural or technical question, want to collaborate on a project, or just want to say hello? Send a note directly or copy my email below.',
  directEmailLabel: 'Direct email',
  copyEmailLabel: 'Copy email address',
  copiedEmailLabel: 'Copied email address',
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
      'Coming soon...',
  },
  {
    id: 'shunda',
    period: '2026',
    role: 'Software Engineer Freelance',
    company: 'Shunda Flavor Nusantara',
    companyUrl: 'https://shundafood.id/en',
    logo: shundaLogo,
    location: 'Indonesia',
    summary:
      'Co-developed the codebase for a CMS-powered company profile website alongside a fellow developer and a UI/UX designer. Owned the end-to-end production deployment and infrastructure setup, including the reverse proxy configuration, website, database, and CMS hosting, and automated daily backups.',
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
      'Deployed an API gateway with a custom permission system, migrated secrets to Secret Management, automated job, and cut Docker image size by 60% and build time by 40%. Rewrote product import pipelines (60% faster changes), automated outlet product & stock syncs, and mentored 20+ developers.',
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
      'Developed a website for MRI and clinic management, a teleconsultation chat widget, and a DICOM system for clinic USG usage tracking alongside DevOps and IT Support. Also set up error tracking, an SFTP server for secure stakeholder file exchange.',
  },
] as const;

export const INITIAL_VISIBLE_EXPERIENCE_COUNT = 3;

export const RECENT_EXPERIENCE: readonly ExperienceItem[] =
  DETAILED_EXPERIENCE.slice(0, INITIAL_VISIBLE_EXPERIENCE_COUNT);
