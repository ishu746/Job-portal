import React, { createContext, useContext, useState } from 'react';
import { lightTheme, darkTheme } from '../theme';

const ThemeContext = createContext();

export const useThemeMode = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeMode must be used within ThemeProvider');
  }
  return context;
};

// Keep backward compatibility with old useTheme name
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return { theme: context.theme };
};

export const ThemeProvider = ({ children }) => {
  // Get initial mode from localStorage or default to light
  const [mode, setMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme-mode') || 'light';
    }
    return 'light';
  });

  // Select theme based on mode
  const theme = mode === 'dark' ? darkTheme : lightTheme;

  // Toggle mode
  const toggleMode = () => {
    setMode(prevMode => {
      const newMode = prevMode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme-mode', newMode);
      return newMode;
    });
  };

  // Set dark mode
  const setDarkMode = () => {
    setMode('dark');
    localStorage.setItem('theme-mode', 'dark');
  };

  // Set light mode
  const setLightMode = () => {
    setMode('light');
    localStorage.setItem('theme-mode', 'light');
  };

  const value = {
    theme,
    mode,
    toggleMode,
    setDarkMode,
    setLightMode,
    isDarkMode: mode === 'dark',
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};
