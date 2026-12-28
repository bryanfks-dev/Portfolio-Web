export const THEME_MODES = ['light', 'dark'] as const;

export type ThemeMode = (typeof THEME_MODES)[number];

export interface ThemeOption {
  readonly id: ThemeMode;
  readonly label: string;
  readonly code: string;
}

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { id: 'light', label: 'Light', code: 'LIGHT' },
  { id: 'dark', label: 'Dark', code: 'DARK' },
] as const;
