import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { parseLabIdFromLocation } from './courseMeta.js';
import './style.css';

const initialLabId = parseLabIdFromLocation(
  window.location.pathname,
  window.location.search,
  window.location.hash
);

const rootElement = document.getElementById('root');

if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, <App initialLabId={initialLabId} />);
} else {
  createRoot(rootElement).render(<App initialLabId={initialLabId} />);
}
