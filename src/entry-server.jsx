import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App.jsx';

export function render(initialLabId = null) {
  return renderToString(<App initialLabId={initialLabId} />);
}
