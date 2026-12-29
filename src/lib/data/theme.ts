import type { ThemeMode, ThemeOption } from '#lib/types/theme';

export const THEME_MODES: readonly ThemeMode[] = ['light', 'dark'] as const;

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { id: 'light', label: 'Light' },
  { id: 'dark', label: 'Dark' },
] as const;
