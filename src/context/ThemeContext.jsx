import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {},
  setTheme: () => {}
});

export const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(() => {
    if (typeof window === 'undefined') return 'light';
    const stored = localStorage.getItem('vsm4_theme') || localStorage.getItem('nexvsm_theme');
    // Light is the default; dark only applies when the visitor chose it with the toggle.
    return stored === 'dark' ? 'dark' : 'light';
  });

  const updateFavicon = (themeMode) => {
    if (typeof document === 'undefined') return;
    try {
      const favicon = document.getElementById('app-favicon') || document.querySelector("link[rel*='icon']");
      if (favicon) {
        favicon.href = themeMode === 'dark' ? '/assets/vsm-icon-white.png' : '/assets/vsm-icon-black.png';
      }
    } catch (e) {}
  };

  const applyTheme = (newTheme) => {
    const root = document.documentElement;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', newTheme === 'dark' ? '#0D0D0D' : '#FFFFFF');
    if (newTheme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
      root.style.colorScheme = 'dark';
      document.body.style.backgroundColor = '#0D0D0D';
      updateFavicon('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      root.style.colorScheme = 'light';
      document.body.style.backgroundColor = '#FFFFFF';
      updateFavicon('light');
    }
  };

  const setTheme = (newTheme) => {
    setThemeState(newTheme);
    localStorage.setItem('vsm4_theme', newTheme);
    applyTheme(newTheme);
  };

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
