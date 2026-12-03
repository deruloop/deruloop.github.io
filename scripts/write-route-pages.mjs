// GitHub Pages has no rewrites, so a route without its own file is served
// from 404.html with HTTP status 404. The page still renders in a browser,
// but crawlers and App Review see a missing page. This copies the built
// index.html to dist/<route>.html, which Pages serves at /<route> with
// status 200, and to dist/<route>/index.html for /<route>/. Unknown paths
// still get dist/404.html.
import { copyFileSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const index = join(dist, 'index.html');

const app = readFileSync('src/App.tsx', 'utf8');
const staticRoutes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)]
  .map((match) => match[1])
  .filter((path) => path !== '/' && !path.includes(':') && !path.includes('*'));

const articlesDir = 'src/content/articles';
const articleRoutes = readdirSync(articlesDir)
  .filter((file) => file.endsWith('.md'))
  .filter((file) => !/^status:\s*["']?coming-soon["']?\s*$/m.test(readFileSync(join(articlesDir, file), 'utf8')))
  .map((file) => `/articles/${file.replace(/\.md$/, '')}`);

const routes = [...staticRoutes, ...articleRoutes];
for (const route of routes) {
  const dir = join(dist, route);
  mkdirSync(dir, { recursive: true });
  copyFileSync(index, join(dir, 'index.html'));
  copyFileSync(index, `${dir}.html`);
}
copyFileSync(index, join(dist, '404.html'));

console.log(`Wrote index.html for ${routes.length} routes and 404.html`);
