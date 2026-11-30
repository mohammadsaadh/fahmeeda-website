import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import assert from 'node:assert/strict';
import { render } from '../.prerender/entry-server.js';

const template = await readFile('dist/index.html', 'utf8');
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
const titles = new Set();
const descriptions = new Set();
for (const path of [...pages, '/404']) {
  const { html, head } = render(path);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  const title = head.match(/<title[^>]*>(.*?)<\/title>/)?.[1];
  const description = head.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title) && description && !descriptions.has(description), path);
  titles.add(title);
  descriptions.add(description);
  assert(head.includes('rel="canonical"'), path);
  const file = path === '/404' ? 'dist/404.html' : join('dist', path, 'index.html');
  const document = template.replace(/<title[^>]*>[\s\S]*?<\/title>/, () => head)
    .replace('<div id="root"></div>', () => '<div id="root">' + html + '</div>');
  assert(document.includes(html) && document.includes(head), path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, document);
}
console.log('Verified and rendered ' + pages.length + ' public pages and a 404 page.');
