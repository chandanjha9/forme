// Writes one static HTML file per route, so every page works on any static host.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { render, routes } = await import(pathToFileURL(path.resolve('.ssr/entry-server.js')).href);
const template = await readFile('dist/index.html', 'utf8');

async function write(route, file) {
  const { head, html } = render(route);
  const page = template
    .replace('<!--head-->', () => head)
    .replace('<div id="root"><!--app--></div>', () => `<div id="root" data-route="${route}">${html}</div>`);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, page);
}

for (const route of routes) await write(route, path.join('dist', route, 'index.html'));
await write('/404', 'dist/404.html');
await rm('.ssr', { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages and 404.html`);
