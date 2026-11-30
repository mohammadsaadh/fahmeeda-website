import React from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom/server.js';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';

export function render(path) {
  const context = {};
  const html = renderToString(<HelmetProvider context={context}><StaticRouter location={path}><App /></StaticRouter></HelmetProvider>);
  const { title, meta, link, script } = context.helmet;
  return { html, head: [title, meta, link, script].map(tag => tag.toString()).join('\n') };
}
