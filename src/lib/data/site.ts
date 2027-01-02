import type { Picture } from 'vite-imagetools';

import portraitImage from '#lib/assets/avatars/avatar-1.jpg?enhanced';
import type { NavLinkItem, SiteProfile, SocialLinkItem } from '#lib/types/site';

const avatarModules = import.meta.glob<Picture>(
  '../assets/avatars/*.{jpg,jpeg,png,webp,avif}',
  {
    eager: true,
    query: '?enhanced',
    import: 'default',
  },
);

const hoverPortraits: readonly Picture[] = Object.entries(avatarModules)
  .filter(([path]) => !/\/avatar-1\.[^/]+$/i.test(path))
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, picture]) => picture);

export const SITE_PROFILE: SiteProfile = {
  brand: '_bryanfks',
  name: 'Bryan Fernando',
  role: 'Software Engineer',
  location: 'Jakarta, Indonesia',
  headlineHighlight: 'Software engineer',
  headlineRest: 'building reliable APIs and data systems.',
  bio: 'I am Bryan Fernando Kurniawan Suhartono, a software engineer. I design and maintain high-throughput systems, automations, and developer tools primarily in Go, Python, and TypeScript.',
  portrait: portraitImage,
  hoverPortraits,
  portraitAlt: 'Portrait of Bryan Fernando, Software Engineer',
  email: 'bryfernandoks@gmail.com',
  resumeUrl:
    'https://drive.google.com/file/d/1CRaoCGKQKwS8wOcnRb9vugEbzNv8ITzn/view?usp=sharing',
  copyright: '© 2027 _bryanfks. All rights reserved.',
  mobileCopyright: '© 2027 _bryanfks',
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
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/bryanfks-dev',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/bryan-fernando-kurniawan-suhartono',
    external: true,
  },
  {
    id: 'email',
    label: 'bryfernandoks@gmail.com',
    href: 'mailto:bryfernandoks@gmail.com',
    mono: true,
  },
] as const;
