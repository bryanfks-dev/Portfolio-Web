import type { Picture } from 'vite-imagetools';

export interface SiteProfile {
  readonly brand: string;
  readonly name: string;
  readonly role: string;
  readonly location: string;
  readonly headlineHighlight: string;
  readonly headlineRest: string;
  readonly bio: string;
  readonly portrait: Picture;
  readonly hoverPortraits: readonly Picture[];
  readonly portraitAlt: string;
  readonly email: string;
  readonly resumeUrl: string;
  readonly copyright: string;
  readonly mobileCopyright: string;
}

export interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly mobileLabel?: string;
  readonly tabletLabel?: string;
  readonly href: string;
  readonly external?: boolean;
}

export type SocialLinkId = 'github' | 'linkedin' | 'email';

export interface SocialLinkItem {
  readonly id: SocialLinkId;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly mono?: boolean;
}
