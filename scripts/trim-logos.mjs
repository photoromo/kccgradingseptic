// Trim the owner's phone-canvas PNGs into tight transparent PNGs.
// Usage: put logo-oval.png, logo-badge.png in logos/ then `npm run logos`.
import sharp from 'sharp';
import { existsSync } from 'node:fs';
for (const name of ['logo-oval', 'logo-badge']) {
  const src = `logos/${name}.png`;
  if (!existsSync(src)) { console.log(`skip ${src} (not found)`); continue; }
  // Black canvas -> transparent, then trim.
  const { data, info } = await sharp(src).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < data.length; i += 4) {
    const max = Math.max(data[i], data[i + 1], data[i + 2]);
    if (max < 14) data[i + 3] = 0;
  }
  await sharp(data, { raw: info }).trim().png().toFile(`public/images/${name}.png`);
  console.log(`wrote public/images/${name}.png`);
}
