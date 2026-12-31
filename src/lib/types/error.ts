export interface NotFoundErrorContent {
  readonly tag: string;
  readonly titlePrefix: string;
  readonly titleMiddle: string;
  readonly titleHighlight: string;
  readonly description: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
  readonly illustrationAlt: string;
  readonly statusTag: string;
}

export interface ServerErrorContent {
  readonly defaultStatusLabel: string;
  readonly titleMiddle: string;
  readonly titleHighlight: string;
  readonly description: string;
  readonly primaryCtaLabel: string;
  readonly secondaryCtaLabel: string;
  readonly illustrationAlt: string;
  readonly statusTag: string;
}

export interface ErrorContent {
  readonly notFound: NotFoundErrorContent;
  readonly serverError: ServerErrorContent;
}
