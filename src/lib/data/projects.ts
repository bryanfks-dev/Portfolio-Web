import courtlyImage from '#lib/assets/projects/project-courtly.jpg?enhanced';
import type { ProjectCategoryFilter, ProjectItem } from '#lib/types/projects';

export const PROJECT_FILTERS: readonly ProjectCategoryFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'app', label: 'Apps' },
  { id: 'infra', label: 'Infrastructure' },
  { id: 'tool', label: 'Developer Tools' },
] as const;

export const ALL_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'courtly',
    slug: 'courtly',
    title: 'Courtly',
    stack: ['Flutter', 'Echo (Go)', 'MySQL'],
    year: '2024',
    category: 'Mobile App',
    filterCategory: 'app',
    summary:
      'A mobile application and Go backend for players and court vendors to manage sports court bookings, availability, and schedules in one centralized platform.',
    image: courtlyImage,
    imageAlt: 'Courtly mobile app studio mockup',
    href: '/projects/courtly',
    role: 'Creator & Developer',
    license: 'Personal Project',
    repos: [
      {
        label: 'Backend',
        url: 'https://github.com/bryanfks-dev/Courtly-Service',
      },
      {
        label: 'Player App',
        url: 'https://github.com/bryanfks-dev/Courtly',
      },
      {
        label: 'Vendor App',
        url: 'https://github.com/bryanfks-dev/Courtly-Vendor',
      },
    ],
    overview:
      'Both players and sports venue vendors struggle to keep track of court reservations, availability, and schedules without a centralized platform—leading to scheduling conflicts, manual coordination, and missed slots.',
    architecture:
      'Courtly splits the experience into dedicated mobile apps for players and venue vendors, connected to a single centralized backend.',
    keyDecisions: [
      {
        title: 'Flutter for the mobile apps',
        detail:
          'Chosen because it was what the team already knew, and it let both the Player App (browsing venues, filtering by sport, and rebooking past slots) and the Vendor App (managing courts, availability, and reservations) run on Android and iOS from one shared codebase with a consistent design.',
      },
      {
        title: 'Go for the backend',
        detail:
          'Chosen because it is simple, reliable, and fast—keeping court availability, bookings, and schedules responsive without unnecessary complexity.',
      },
    ],
    impacts: [
      {
        highlight: 'For players & vendors',
        detail:
          'supporting both court discovery/booking and vendor management.',
      },
      {
        highlight: 'Sport filtering & rebooking',
        detail:
          'making it quick for players to find courts and rebook past slots.',
      },
      {
        highlight: 'Go-powered backend',
        detail: 'serving fast, structured availability and booking APIs.',
      },
    ],
    metrics:
      'Conflict-Free Slot Booking  |  Player & Vendor Apps  |  Centralized Scheduling',
  },
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = ALL_PROJECTS.slice(
  0,
  3,
);

export const PROJECT_DETAIL_CONTENT = {
  backLabel: 'Back to all projects',
  eyebrow: '>_ Case Study',
  repoCtaLabel: 'View project',
  discussCtaLabel: 'Discuss this project',
} as const;
