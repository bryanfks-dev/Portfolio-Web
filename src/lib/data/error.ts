import type { ErrorContent } from '#lib/types/error';

export const ERROR_CONTENT: ErrorContent = {
  notFound: {
    tag: 'HTTP 404 · Lost in Transit',
    titlePrefix: '404',
    titleMiddle: '— That page',
    titleHighlight: "isn't here",
    description:
      "Looks like this route wandered off the map. The URL you opened may have moved or doesn't exist in the server.",
    primaryCtaLabel: 'Back to work',
    secondaryCtaLabel: 'View all projects',
    illustrationAlt:
      'Playful illustration of a retro terminal mascot holding a map with a question mark',
    statusTag: 'route: /dev/null',
  },
  serverError: {
    defaultStatusLabel: 'Server Error',
    titleMiddle: '— Something broke',
    titleHighlight: 'on our end',
    description:
      'Our server tripped over a loose wire and dropped this request. Give it a quick retry or head back to safety.',
    primaryCtaLabel: 'Retry request',
    secondaryCtaLabel: 'Back to work',
    illustrationAlt:
      'Playful illustration of a dizzy retro server mascot with a bandage and comic sparks',
    statusTag: 'status: needs coffee',
  },
} as const;
