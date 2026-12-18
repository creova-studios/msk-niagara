import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { sitePaths } from '../../src/app/utils/sitePaths.ts';
import { localizePath } from '../../src/app/utils/i18nPath.ts';
import { loadRepositoryContent } from './content.mjs';

const outDir = 'dist-pages';
const html = await readFile(join(outDir, 'index.html'), 'utf8');
const hubSlugs = (await loadRepositoryContent())
  .filter((item) => item._type === 'researchHub')
  .map((item) => item.slug.current);

const routes = Object.values(sitePaths).flatMap((path) =>
  path === sitePaths.hub ? hubSlugs.map((slug) => path.replace(':hubId', slug)) : [path],
);

for (const route of routes) {
  for (const language of ['en', 'fr']) {
    const localized = localizePath(route, language);
    if (localized === '/') continue;

    const directory = join(outDir, localized.slice(1));
    await mkdir(directory, { recursive: true });
    await writeFile(join(directory, 'index.html'), html.replace('<html lang="en">', `<html lang="${language}">`));
  }
}

await writeFile(join(outDir, '404.html'), html);
await writeFile(join(outDir, 'robots.txt'), 'User-agent: *\nAllow: /\n');
await rm(join(outDir, 'sitemap.xml'), { force: true });
console.log(`Created ${routes.length * 2} English and French routes and a 404 page.`);
