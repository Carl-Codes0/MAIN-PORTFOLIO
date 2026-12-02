// Turns the originals in assets-src/ into responsive WebP files in public/images/.
import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

const out = 'public/images';
await mkdir(out, { recursive: true });

const jobs = [
  // [source, output name, widths, crop]
  ['sand-glasses-avatar.png', 'portrait-night', [640, 948], null],
  ['avatars.png', 'portrait-studio', [480, 784], { left: 0, top: 40, width: 784, height: 1100 }],
  ['mlsuites.png', 'ml-suites', [720, 1280, 1900], null],
  ['monito.png', 'monito', [720, 1280, 1900], null],
  ['bean-scene.png', 'bean-scene', [720, 1280], null],
  ['jhackys.png', 'jhackys', [720, 1280], null],
  ['tele-health.png', 'tele-health', [720, 1280], null],
  ['lauras-closet.png', 'lauras-closet', [720, 1224], null],
];

for (const [src, name, widths, crop] of jobs) {
  for (const w of widths) {
    let img = sharp(`assets-src/${src}`);
    if (crop) img = img.extract(crop);
    const info = await img.resize({ width: w, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${out}/${name}-${w}.webp`);
    console.log(name, w, `${info.width}x${info.height}`, `${Math.round(info.size / 1024)}kB`);
  }
}

// Social sharing card
const face = await sharp(await sharp('assets-src/sand-glasses-avatar.png').resize({ height: 760 }).toBuffer())
  .extract({ left: 0, top: 70, width: 434, height: 630 })
  .toBuffer();
const type = Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<g font-family="Arial, Helvetica, sans-serif" font-weight="700" fill="#ecebe4">
<text x="64" y="270" font-size="96" letter-spacing="-4">CARL JAMES</text>
<text x="64" y="370" font-size="96" letter-spacing="-4">AVENIDO</text>
<text x="66" y="450" font-size="28" fill="#c8f53c">WEB DEVELOPER · CEBU, PHILIPPINES</text></g></svg>`);
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#05080b' } })
  .composite([{ input: face, left: 750, top: 0 }, { input: type, left: 0, top: 0 }])
  .jpeg({ quality: 86 })
  .toFile('public/og.jpg');
