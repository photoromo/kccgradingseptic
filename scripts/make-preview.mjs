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
