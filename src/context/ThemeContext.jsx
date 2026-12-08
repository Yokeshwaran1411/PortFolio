import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';

export const ACCENT_THEMES = [
  { id: 'lime', label: 'Matrix', dark: '#a8ff60', dark2: '#5fdb73', light: '#398b21', light2: '#5eaa3e' },
  { id: 'cyan', label: 'Cyber Cyan', dark: '#38bdf8', dark2: '#0ea5e9', light: '#0284c7', light2: '#0369a1' },
  { id: 'violet', label: 'Ultra Violet', dark: '#a78bfa', dark2: '#8b5cf6', light: '#7c3aed', light2: '#6d28d9' },
  { id: 'amber', label: 'Solar Amber', dark: '#fbbf24', dark2: '#f59e0b', light: '#d97706', light2: '#b45309' },
  { id: 'rose', label: 'Neon Rose', dark: '#fb7185', dark2: '#f43f5e', light: '#e11d48', light2: '#be123c' },
  { id: 'emerald', label: 'Mint Core', dark: '#34d399', dark2: '#10b981', light: '#059669', light2: '#047857' },
];

const ThemeContext = createContext();

function runWithViewTransition(event, updateFn) {
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!document.startViewTransition || prefersReducedMotion) {
    updateFn();
    return;
  }

  const x = event?.clientX ?? window.innerWidth / 2;
  const y = event?.clientY ?? window.innerHeight / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y)
  );

  document.documentElement.style.setProperty('--vt-x', `${x}px`);
  document.documentElement.style.setProperty('--vt-y', `${y}px`);
  document.documentElement.style.setProperty('--vt-r', `${endRadius}px`);

  document.startViewTransition(() => {
    updateFn();
  });
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('y-theme');
    return saved || 'dark';
  });

  const [accent, setAccent] = useState(() => {
    const saved = localStorage.getItem('y-accent');
    return ACCENT_THEMES.some(t => t.id === saved) ? saved : 'lime';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('y-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    localStorage.setItem('y-accent', accent);
  }, [accent]);

  const toggleTheme = useCallback((event) => {
    runWithViewTransition(event, () => {
      setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
    });
  }, []);

  const changeAccent = useCallback((newAccent, event) => {
    if (newAccent === accent) return;
    runWithViewTransition(event, () => {
      setAccent(newAccent);
    });
  }, [accent]);

  const cycleRandomAccent = useCallback((event) => {
    const others = ACCENT_THEMES.filter(t => t.id !== accent);
    const next = others[Math.floor(Math.random() * others.length)];
    runWithViewTransition(event, () => {
      setAccent(next.id);
    });
  }, [accent]);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        setTheme,
        accent,
        changeAccent,
        cycleRandomAccent,
        accentThemes: ACCENT_THEMES,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
