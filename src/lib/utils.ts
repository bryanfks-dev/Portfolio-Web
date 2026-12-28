import {
  createTV,
  cx,
  extendTailwindMerge,
  type VariantProps,
} from 'tailwind-variants/config';

const CUSTOM_TEXT_SIZES = [
  'display-lg',
  'display-lg-mobile',
  'headline-lg',
  'headline-lg-mobile',
  'headline-md',
  'title-lg',
  'title-md',
  'body-lg',
  'body-md',
  'label-lg',
  'label-sm',
  'mono-md',
  'mono-sm',
] as const;

const twMergeConfig = {
  extend: {
    classGroups: {
      'font-size': [{ text: [...CUSTOM_TEXT_SIZES] }],
    },
  },
};

const customTwMerge = extendTailwindMerge(twMergeConfig);

export const cn = (...inputs: Parameters<typeof cx>): string =>
  customTwMerge(cx(inputs));

export const tv = createTV({ twMergeConfig });

export type { VariantProps };

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChild<T> = T extends { child?: any } ? Omit<T, 'child'> : T;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type WithoutChildren<T> = T extends { children?: any }
  ? Omit<T, 'children'>
  : T;
export type WithoutChildrenOrChild<T> = WithoutChildren<WithoutChild<T>>;
export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & {
  ref?: U | null;
};
