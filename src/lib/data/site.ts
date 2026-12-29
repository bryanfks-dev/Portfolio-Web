import portraitImage from '#lib/assets/engineer-portrait.jpg?enhanced';

export interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly mobileLabel?: string;
  readonly tabletLabel?: string;
  readonly href: string;
  readonly external?: boolean;
}

export interface SocialLinkItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly mono?: boolean;
}

export const SITE_PROFILE = {
  brand: 'arjun.systems',
  name: 'Arjun Nair',
  role: 'Software Engineer',
  tagline: 'Go · Rust · Distributed Systems',
  location: 'Seattle, WA',
  specialty: 'Backend & Distributed Systems',
  headlineHighlight: 'Software engineer',
  headlineRest: 'building reliable APIs and data systems.',
  bio: 'I am Arjun Nair, a software engineer based in Seattle. I design and maintain high-throughput backend services, storage pipelines, and developer tools primarily in Go and Rust.',
  portrait: portraitImage,
  portraitAlt: 'Portrait of Arjun Nair, Backend Software Engineer',
  email: 'arjun@nair.systems',
  copyright: '© 2026 Arjun Nair. All rights reserved.',
  mobileCopyright: '© 2026 Arjun Nair',
} as const;

export const NAV_LINKS: readonly NavLinkItem[] = [
  { id: 'work', label: 'Work', href: '/' },
  { id: 'projects', label: 'Projects', href: '/projects' },
  {
    id: 'about',
    label: 'About & Contact',
    tabletLabel: 'About',
    mobileLabel: 'About',
    href: '/about',
  },
  {
    id: 'resume',
    label: 'Resume',
    href: '/about#resume',
  },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com', external: true },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com',
    external: true,
  },
  {
    id: 'email',
    label: 'arjun@nair.systems',
    href: 'mailto:arjun@nair.systems',
    mono: true,
  },
] as const;
