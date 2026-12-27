import fs from 'node:fs/promises';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from '../src/App';
import { LOCALIZED_PRERENDER_ROUTES, injectPrerenderedPage } from '../src/lib/prerenderUtils';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

async function prerenderAllRoutes() {
  const templatePath = path.join(DIST_DIR, 'index.html');
  const templateHtml = await fs.readFile(templatePath, 'utf-8');

  let generatedCount = 0;

  for (const entry of LOCALIZED_PRERENDER_ROUTES) {
    const renderedAppHtml = renderToString(
      React.createElement(App, {
        initialPath: entry.routePath,
        initialLanguage: entry.language,
      })
    );

    const finalHtml = injectPrerenderedPage(
      templateHtml,
      entry.routePath,
      renderedAppHtml,
      entry.language
    );

    const outPath =
      entry.urlPath === '/'
        ? templatePath
        : path.join(DIST_DIR, entry.urlPath.replace(/^\/+/, ''), 'index.html');

    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, finalHtml, 'utf-8');
    generatedCount += 1;
  }

  console.log(
    `[prerender] Generated ${generatedCount} static HTML routes in ${path.relative(process.cwd(), DIST_DIR)}/`
  );
}

prerenderAllRoutes().catch((error) => {
  console.error('[prerender] Failed to generate static HTML routes:', error);
  process.exit(1);
});
