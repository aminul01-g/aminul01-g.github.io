#!/usr/bin/env node
/**
 * Minimal static server for local Playwright and Lighthouse runs.
 *
 * GitHub Pages serves `dist/` directly and returns `404.html` for unknown paths.
 * This server mirrors that behaviour so tests exercise the real build without
 * depending on Astro's background preview daemon.
 */
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const portArgIndex = process.argv.indexOf('--port');
const port = Number(portArgIndex >= 0 ? process.argv[portArgIndex + 1] : process.env.PORT || 4321);

const types = new Map([
  ['.html', 'text/html; charset=utf-8'],
  ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'],
  ['.json', 'application/json; charset=utf-8'],
  ['.xml', 'application/xml; charset=utf-8'],
  ['.txt', 'text/plain; charset=utf-8'],
  ['.svg', 'image/svg+xml'],
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.webp', 'image/webp'],
  ['.woff2', 'font/woff2'],
  ['.pdf', 'application/pdf'],
  ['.ico', 'image/x-icon'],
]);

const exists = async (file) => {
  try {
    const info = await stat(file);
    return info.isFile();
  } catch {
    return false;
  }
};

const resolveFile = async (urlPath) => {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const safe = path.normalize(clean).replace(/^(\.\.[/\\])+/, '');
  const target = path.join(root, safe);

  if (!target.startsWith(root)) return null;
  if (await exists(target)) return target;
  if (await exists(path.join(target, 'index.html'))) return path.join(target, 'index.html');
  if (await exists(`${target}.html`)) return `${target}.html`;
  return null;
};

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url ?? '/', `http://${request.headers.host ?? 'localhost'}`);
    const file = await resolveFile(url.pathname);

    if (!file) {
      const notFound = path.join(root, '404.html');
      response.writeHead(404, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
      });
      if (await exists(notFound)) createReadStream(notFound).pipe(response);
      else response.end('Not found');
      return;
    }

    response.writeHead(200, {
      'Content-Type': types.get(path.extname(file)) ?? 'application/octet-stream',
      'Cache-Control': 'no-store',
    });

    if (request.method === 'HEAD') {
      response.end();
      return;
    }

    createReadStream(file).pipe(response);
  } catch {
    response.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Internal server error');
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`Serving dist/ at http://127.0.0.1:${port}`);
});
