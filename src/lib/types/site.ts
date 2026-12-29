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
