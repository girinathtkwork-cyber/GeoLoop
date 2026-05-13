import React, { createContext, useContext, useMemo, useState } from 'react';

const palettes = {
  light: {
    mode: 'light',
    background: '#fff5f5',
    surface: '#ffffff',
    surfaceElevated: '#fff0f3',
    card: '#fff8f8',
    border: '#f0dde2',
    textPrimary: '#1a0a12',
    textSecondary: '#6b5862',
    textMuted: '#9d8b95',
    accent: '#c0092e',
    accentSoft: '#ffe0e6',
    accentGradientEnd: '#a00828',
    aqua: '#2bb5a0',
    aquaSoft: '#e0f7f3',
    warning: '#f4c700',
    warningSoft: '#fff8d6',
    success: '#2f9b6f',
    danger: '#d03850',
    overlay: 'rgba(41, 20, 33, 0.06)',
    tabBackground: '#fff0f2',
    tabActive: '#c0092e',
    tabInactive: '#a89298',
    headerBackground: '#fff5f5',
    shadow: 'rgba(180, 40, 80, 0.10)',
    yellowCard: '#fef3c7',
    yellowCardBorder: '#fde68a',
    greenCard: '#dcfce7',
    greenCardBorder: '#bbf7d0',
    mintCard: '#e0f7f3',
    pinkCard: '#fce7f3',
  },
  dark: {
    mode: 'dark',
    background: '#0d1020',
    surface: '#171a2c',
    surfaceElevated: '#1f2337',
    card: '#1c2033',
    border: '#2b3150',
    textPrimary: '#f4f4f8',
    textSecondary: '#b8bfd4',
    textMuted: '#8990ab',
    accent: '#ff417e',
    accentSoft: '#4a2032',
    accentGradientEnd: '#d0305a',
    aqua: '#3ee3d8',
    aquaSoft: '#1b3b3a',
    warning: '#ffd54a',
    warningSoft: '#443a1f',
    success: '#50c995',
    danger: '#ff6a86',
    overlay: 'rgba(0, 0, 0, 0.26)',
    tabBackground: '#121528',
    tabActive: '#ff417e',
    tabInactive: '#6d7698',
    headerBackground: '#101527',
    shadow: 'rgba(0, 0, 0, 0.4)',
    yellowCard: '#3a3520',
    yellowCardBorder: '#554e28',
    greenCard: '#1a3328',
    greenCardBorder: '#264d38',
    mintCard: '#1b3b3a',
    pinkCard: '#3a202e',
  },
};

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  const value = useMemo(() => {
    const colors = isDarkMode ? palettes.dark : palettes.light;

    return {
      isDarkMode,
      colors,
      toggleTheme,
    };
  }, [isDarkMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
}

export { ThemeContext };
