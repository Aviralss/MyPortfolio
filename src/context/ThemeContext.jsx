import { createContext, useContext, useEffect, useState } from 'react';

export const THEMES = [
  { id: 'obsidian', label: 'Obsidian Dark', shortLabel: 'Obsidian', dot: '#6366F1' },
  { id: 'graphite', label: 'Charcoal Dark', shortLabel: 'Graphite', dot: '#10B981' },
  { id: 'daylight', label: 'Clean Light', shortLabel: 'Daylight', dot: '#4F46E5' },
];

const STORAGE_KEY = 'portfolio-theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && THEMES.some((t) => t.id === saved)) {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'obsidian';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const cycleTheme = () => {
    setTheme((prev) => {
      const idx = THEMES.findIndex((t) => t.id === prev);
      return THEMES[(idx + 1) % THEMES.length].id;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, cycleTheme, themes: THEMES }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
