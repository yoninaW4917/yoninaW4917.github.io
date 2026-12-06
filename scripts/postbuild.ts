/*
  Runs after `vite build`. GitHub Pages serves static files only, so a single
  index.html would make every deep link a 404 and every share preview the
  homepage's. This writes:

    dist/<route>.html and dist/<route>/index.html
        the built page with that route's title, description, canonical URL and
        Open Graph tags. Both forms exist so /research and /research/ resolve.
    dist/404.html
        the app shell for any other path; the router renders "not found".
    dist/sitemap.xml

  It also drops the authoring notes (README.md, .gitkeep) that Vite copies
  from public/. Run with Node >= 22.18, which strips TypeScript types natively.
*/
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { routeMeta, siteName, siteUrl } from '../src/content/seo.ts';
import { writing } from '../src/content/writing.ts';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const template = readFileSync(join(dist, 'index.html'), 'utf8');

type Page = { path: string; title: string; description: string; type: 'website' | 'article' };

const pages: Page[] = [
  ...routeMeta.map((r) => ({ ...r, type: 'website' as const })),
  ...writing
    .filter((w) => !w.placeholder)
    .map((w) => ({
      path: `/creative/writing/${w.slug}`,
      title: `${w.title} — ${siteName}`,
      description: w.standfirst,
      type: 'article' as const,
    })),
];

const attr = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const text = (v: string) => v.replace(/&/g, '&amp;').replace(/</g, '&lt;');

/** Replace exactly one match, or fail the build: a silent miss would ship the wrong preview. */
function swap(html: string, pattern: RegExp, next: string, what: string): string {
  const matches = html.match(new RegExp(pattern.source, 'g'));
  if (matches?.length !== 1) throw new Error(`postbuild: expected one ${what} in dist/index.html, found ${matches?.length ?? 0}`);
  return html.replace(pattern, next);
}

const meta = (key: 'name' | 'property', name: string) =>
  new RegExp(`<meta\\s+${key}="${name}"\\s+content="[^"]*"\\s*/?>`);

function render(page: Page): string {
  const url = siteUrl + (page.path === '/' ? '/' : page.path);
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${text(page.title)}</title>`, '<title>');
  html = swap(html, meta('name', 'description'), `<meta name="description" content="${attr(page.description)}" />`, 'description');
  html = swap(html, /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${url}" />`, 'canonical');
  html = swap(html, meta('property', 'og:type'), `<meta property="og:type" content="${page.type}" />`, 'og:type');
  html = swap(html, meta('property', 'og:title'), `<meta property="og:title" content="${attr(page.title)}" />`, 'og:title');
  html = swap(
    html,
    meta('property', 'og:description'),
    `<meta property="og:description" content="${attr(page.description)}" />`,
    'og:description',
  );
  html = swap(html, meta('property', 'og:url'), `<meta property="og:url" content="${url}" />`, 'og:url');
  return html;
}

function write(file: string, html: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

for (const page of pages) {
  const html = render(page);
  if (page.path === '/') {
    write(join(dist, 'index.html'), html);
    continue;
  }
  const rel = page.path.replace(/^\//, '');
  write(join(dist, `${rel}.html`), html);
  write(join(dist, rel, 'index.html'), html);
}

// Unknown paths: boot the app so the router can show its own not-found page.
const notFound = render({
  path: '/',
  title: `Page not found — ${siteName}`,
  description: 'This page does not exist. The site starts at the homepage.',
  type: 'website',
})
  .replace(/<link\s+rel="canonical"[^>]*>\s*/, '')
  .replace('</title>', '</title>\n    <meta name="robots" content="noindex" />');
write(join(dist, '404.html'), notFound);

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
write(join(dist, 'sitemap.xml'), sitemap);

// Authoring notes copied from public/ are not part of the site, and neither
// are the media folders they leave empty.
function prune(dir: string): number {
  let removed = 0;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      removed += prune(p);
      if (readdirSync(p).length === 0) rmSync(p, { recursive: true });
    } else if (name === 'README.md' || name === '.gitkeep') {
      rmSync(p);
      removed++;
    }
  }
  return removed;
}
const pruned = existsSync(dist) ? prune(dist) : 0;

console.log(`postbuild: ${pages.length} route entries, 404.html, sitemap.xml; removed ${pruned} authoring files`);
