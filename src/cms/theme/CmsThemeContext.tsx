import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { CmsTheme } from '@/src/cms/types';

const CMS_THEME_STORAGE_KEY = 'fisiolife_cms_theme';

interface CmsThemeContextValue {
  theme: CmsTheme;
  isDark: boolean;
  setTheme: (next: CmsTheme) => void;
  toggleTheme: () => void;
}

const CmsThemeContext = createContext<CmsThemeContextValue | null>(null);

function readStoredCmsTheme(): CmsTheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const stored = window.localStorage.getItem(CMS_THEME_STORAGE_KEY);
    return stored === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function persistCmsTheme(theme: CmsTheme) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CMS_THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota or private-mode errors cleanly
  }
}

export function CmsThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<CmsTheme>(() => readStoredCmsTheme());

  const setTheme = useCallback((next: CmsTheme) => {
    setThemeState(next);
    persistCmsTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: CmsTheme = prev === 'light' ? 'dark' : 'light';
      persistCmsTheme(next);
      return next;
    });
  }, []);

  const value = useMemo<CmsThemeContextValue>(
    () => ({
      theme,
      isDark: theme === 'dark',
      setTheme,
      toggleTheme,
    }),
    [theme, setTheme, toggleTheme],
  );

  return <CmsThemeContext.Provider value={value}>{children}</CmsThemeContext.Provider>;
}

export function useCmsTheme(): CmsThemeContextValue {
  const ctx = useContext(CmsThemeContext);
  if (!ctx) {
    throw new Error('useCmsTheme must be used inside CmsThemeProvider');
  }
  return ctx;
}
