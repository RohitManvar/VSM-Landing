import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext.jsx';

/**
 * Renders the landing page to static HTML at build time so search crawlers,
 * AI bots, and initial paints receive complete semantic content before JS loads.
 */
export function render() {
  return renderToString(
    <ThemeProvider>
      <App ssr />
    </ThemeProvider>
  );
}
