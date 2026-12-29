import { getContext, setContext } from 'svelte';

import type { ThemeMode } from '#lib/types/theme';

const STORAGE_KEY = 'theme';
const THEME_CONTEXT_KEY = Symbol('theme');

export interface ThemeContext {
  readonly current: ThemeMode;
  readonly isDark: boolean;
  readonly setTheme: (mode: ThemeMode) => void;
}

const readInitialTheme = (): ThemeMode => {
  if (typeof document === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light';
};

export const setThemeContext = (): ThemeContext => {
  let current = $state<ThemeMode>('light');

  const setTheme = (mode: ThemeMode): void => {
    current = mode;
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('dark', mode === 'dark');
    }
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch {
      // Ignore storage access errors
    }
  };

  $effect(() => {
    const initial = readInitialTheme();
    current = initial;
    document.documentElement.classList.toggle('dark', initial === 'dark');
  });

  const context: ThemeContext = {
    get current(): ThemeMode {
      return current;
    },
    get isDark(): boolean {
      return current === 'dark';
    },
    setTheme,
  };

  return setContext(THEME_CONTEXT_KEY, context);
};

export const getThemeContext = (): ThemeContext => {
  const context = getContext<ThemeContext | undefined>(THEME_CONTEXT_KEY);
  if (!context) {
    throw new Error(
      'getThemeContext must be called within a component wrapped by setThemeContext',
    );
  }
  return context;
};
