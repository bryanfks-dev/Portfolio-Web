interface NavLinkItem {
  readonly id: string;
  readonly label: string;
  readonly mobileLabel?: string;
  readonly tabletLabel?: string;
  readonly href: string;
  readonly external?: boolean;
}

interface SocialLinkItem {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly external?: boolean;
  readonly mono?: boolean;
}
