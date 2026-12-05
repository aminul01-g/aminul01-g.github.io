#!/usr/bin/env node
/**
 * Static integrity checks for the built site.
 *
 * Verifies that every internal link and asset points at a file in dist/, that
 * each page has a title, description and canonical URL, and that ids are unique
 * within a page. External URLs are intentionally not fetched here; they are
 * checked separately because network failures make CI flaky.
 */
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

if (!existsSync(dist)) {
  console.error('dist/ does not exist. Run `npm run build` first.');
  process.exit(1);
}

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else files.push(full);
  }
  return files;
};

const pages = (await walk(dist)).filter((file) => file.endsWith('.html'));
const errors = [];
const checked = new Set();

const normalize = (urlPath) => {
  const clean = decodeURI(urlPath.split('#')[0].split('?')[0]);
  if (clean === '' || clean === '/') return path.join(dist, 'index.html');
  const relative = clean.replace(/^\//, '');
  const candidates = [
    path.join(dist, relative),
    path.join(dist, relative, 'index.html'),
    path.join(dist, `${relative}.html`),
  ];
  return candidates.find((candidate) => existsSync(candidate) && candidate.startsWith(dist));
};

for (const page of pages) {
  const html = await readFile(page, 'utf8');
  const rel = path.relative(dist, page);

  /* Astro redirect stubs (meta refresh) are intentionally minimal:
     skip the content-page metadata rules, still validate their links. */
  const isRedirectStub = /http-equiv="refresh"/i.test(html);

  const title = html.match(/<title>([^<]+)<\/title>/i);
  const description = html.match(/<meta name="description" content="([^"]*)"/i);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i);
  if (!isRedirectStub) {
    if (!title || title[1].trim().length < 8) errors.push(`${rel}: missing or short <title>`);
    if (!description || description[1].trim().length < 40)
      errors.push(`${rel}: missing or short description`);
    if (!canonical) errors.push(`${rel}: missing canonical link`);
  }

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  for (const id of new Set(duplicates)) errors.push(`${rel}: duplicate id "${id}"`);

  const directLinks = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((match) => match[1]);
  const srcsetLinks = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((match) =>
    match[1].split(',').map((part) => part.trim().split(/\s+/)[0])
  );
  const links = [...directLinks, ...srcsetLinks];

  for (const href of links) {
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:'))
      continue;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href)) continue;
    if (!href.startsWith('/')) {
      errors.push(`${rel}: relative link "${href}" (use root-relative URLs)`);
      continue;
    }

    const target = normalize(href);
    if (!target) {
      errors.push(`${rel}: broken internal link "${href}"`);
      continue;
    }
    checked.add(href);
  }
}

if (errors.length) {
  console.error(`\n${errors.length} problem(s) found:\n`);
  for (const error of errors) console.error(`  • ${error}`);
  process.exit(1);
}

console.log(
  `Checked ${pages.length} pages and ${checked.size} distinct internal URLs. No broken links, duplicate ids or missing metadata.`
);
