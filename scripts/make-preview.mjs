// Makes dist/ browsable from any sub-path (static file hosting): rewrites root-absolute links to relative ones.
import { readdirSync, readFileSync, writeFileSync, statSync, cpSync, rmSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
rmSync('preview', { recursive: true, force: true });
cpSync('dist', 'preview', { recursive: true });
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
for (const f of walk('preview').filter((f) => f.endsWith('.html'))) {
  const up = relative(dirname(f), 'preview') || '.';
  let h = readFileSync(f, 'utf8');
  h = h.replace(/(href|src|action)="\/(?!\/)([^"]*)"/g, (_, a, p) => {
    const [path, hash = ''] = p.split(/(?=#)/);
    let t = path === '' ? 'index.html' : path.endsWith('/') ? path + 'index.html' : (/\.[a-z0-9]+$/i.test(path) ? path : path + '/index.html');
    return `${a}="${up}/${t}${hash}"`;
  });
  h = h.replace(/srcset="([^"]*)"/g, (m) => m);
  writeFileSync(f, h);
}
console.log('preview ready');
// Artifact hosting reserves "_" prefixes and wants a meta tag: rename _astro -> assets, add search meta, drop non-latin fonts.
import { renameSync } from 'node:fs';
renameSync('preview/_astro', 'preview/assets');
for (const f of readdirSync('preview/assets')) if (/\.woff$|cyrillic|greek|vietnamese|latin-ext/.test(f)) rmSync(join('preview/assets', f));
for (const f of ['sitemap-0.xml', 'sitemap-index.xml', 'robots.txt']) rmSync(join('preview', f), { force: true });
const meta = '<meta name="claude:search" content="Preview of a marketing website for a North Georgia grading, land clearing and septic installation company. Dark charcoal and gold theme with job photos, service cards, county pages and an estimate form.">';
for (const f of walk('preview')) {
  if (f.endsWith('.html') || f.endsWith('.css')) {
    let t = readFileSync(f, 'utf8').replaceAll('_astro/', 'assets/');
    if (f.endsWith('.html')) t = t.replace(/(<title>.*?<\/title>)/, `$1${meta}`);
    writeFileSync(f, t);
  }
}
console.log(walk('preview').map((f) => relative('preview', f)).join('\n'));
