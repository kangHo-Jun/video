import React, { createContext, useContext } from 'react';

const theme = {
  colors: {
    bg: '#0A0A0A',
    point: '#E8A84C',
    text: '#F0EBE3',
    subText: '#6B5B4E',
    cardBg: '#1E1A14',
  },
  fonts: {
    korean: 'Pretendard, sans-serif',
    english: 'Inter, sans-serif',
    code: 'JetBrains Mono, monospace',
  },
  spacing: {
    xs: 8,
    sm: 16,
    md: 24,
    lg: 32,
    xl: 40,
    xxl: 48,
    h1: 64,
    h2: 80,
  },
};

const ThemeContext = createContext(theme);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
);

export const useTheme = () => useContext(ThemeContext);
