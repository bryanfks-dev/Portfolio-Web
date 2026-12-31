import courtlyImage from '#lib/assets/projects/project-courtly.jpg?enhanced';
import leakhoundImage from '#lib/assets/projects/project-leakhound.jpg?enhanced';
import sslProxyServerImage from '#lib/assets/projects/project-ssl-proxy-server.jpg?enhanced';
import type { ProjectCategoryFilter, ProjectItem } from '#lib/types/projects';

export const PROJECT_FILTERS: readonly ProjectCategoryFilter[] = [
  { id: 'all', label: 'All' },
  { id: 'app', label: 'Apps' },
  { id: 'tool', label: 'Developer Tools' },
] as const;

export const ALL_PROJECTS: readonly ProjectItem[] = [
  {
    id: 'leakhound',
    slug: 'leakhound',
    title: 'Leakhound',
    stack: ['Go'],
    year: '2026',
    category: 'Developer Tool',
    filterCategory: 'tool',
    summary:
      'A Go CLI tool for scanning directories to detect leaked credentials using regex rule matching, entropy analysis, and configurable skip rules.',
    image: leakhoundImage,
    imageAlt:
      'Leakhound CLI terminal and credential leak detection studio illustration',
    href: '/projects/leakhound',
    role: 'Creator & Developer',
    license: 'Personal Project',
    repos: [
      {
        label: 'GitHub',
        url: 'https://github.com/bryanfks-dev/Leakhound',
      },
    ],
    overview:
      'Accidental commits of API keys, tokens, and secrets inside project directories can expose sensitive infrastructure—requiring a fast, local check to verify whether a directory contains leaked credentials before code is shared or pushed.',
    architecture:
      'A Go-based command-line scanner configured via CLI flags that traverses target directories, applies skip rules to exclude irrelevant paths, and evaluates file contents using both regex rule matching and entropy analysis.',
    keyDecisions: [
      {
        title: 'Regex rules paired with entropy analysis',
        detail:
          'Combines pattern-based regex matching for known credential formats with entropy analysis to catch high-randomness secrets that static rules alone might miss.',
      },
      {
        title: 'Skip rules & CLI flag configuration',
        detail:
          'Uses configurable skip rules and CLI flags so scans stay focused on relevant files without manual filtering.',
      },
    ],
    impacts: [
      {
        highlight: 'Exact leak location',
        detail:
          'reporting the matching credential line and its file path for immediate remediation.',
      },
      {
        highlight: 'Dual detection engine',
        detail:
          'combining regex rule matching with entropy analysis across scanned directories.',
      },
      {
        highlight: 'Focused directory scans',
        detail:
          'built in Go with CLI flags and skip rules for fast local execution.',
      },
    ],
    notes: [
      'Updating rules.yaml with PR(s) are welcomed!'
    ],
    metrics:
      'Regex + Entropy Detection  |  Skip Rules & CLI Flags  |  Line & Filepath Output',
  },
  {
    id: 'ssl-proxy-server',
    slug: 'ssl-proxy-server',
    title: 'SSL Proxy Server',
    stack: ['TypeScript', 'Express'],
    year: '2025',
    category: 'Developer Tool',
    filterCategory: 'tool',
    summary:
      'A lightweight, customizable HTTPS reverse proxy for local development that forwards encrypted traffic on port 443 to any local HTTP target.',
    image: sslProxyServerImage,
    imageAlt:
      'SSL Proxy Server terminal and HTTPS localhost studio illustration',
    href: '/projects/ssl-proxy-server',
    role: 'Creator & Developer',
    license: 'ISC License',
    repos: [
      {
        label: 'GitHub',
        url: 'https://github.com/bryanfks-dev/SSL-Proxy-Server',
      },
    ],
    overview:
      'Modern browser APIs, Service Workers, HTTP/2, and third-party OAuth or payment callbacks often require HTTPS even in local development—forcing developers to manually configure Nginx or complex proxy setups just to test against localhost.',
    architecture:
      "A single-command Node.js and Express reverse proxy using http-proxy and Node's native https module, terminating local TLS with mkcert-generated certificates and forwarding requests to the target URL.",
    keyDecisions: [
      {
        title: 'Express + http-proxy',
        detail:
          'Pairs Express middleware hooks with http-proxy so developers can easily inspect, log, or customize request handling while forwarding traffic with changeOrigin enabled.',
      },
      {
        title: 'Local mkcert TLS termination',
        detail:
          'Loads localhost.pem and localhost-key.pem up front with strict file-existence assertions, serving trusted HTTPS on port 443 without manual Nginx configuration.',
      },
    ],
    impacts: [
      {
        highlight: 'Zero-config local HTTPS',
        detail:
          'bridging http://localhost:3000 to https://localhost:443 in a single CLI command.',
      },
      {
        highlight: 'Extensible middleware pipeline',
        detail:
          'built on Express for quick request inspection, headers, or custom routing.',
      },
      {
        highlight: 'Type-safe & lightweight',
        detail:
          'written in TypeScript with minimal dependencies and fast startup.',
      },
    ],
    metrics:
      'Single-Command CLI  |  Local TLS Termination  |  Extensible Express Middleware',
  },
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
