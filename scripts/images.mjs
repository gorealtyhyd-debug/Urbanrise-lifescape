// Turns every picture in /images-source into small web versions in /public/images.
// Run `npm run images` after adding or replacing a picture.
import {mkdir, readdir, rm, writeFile} from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'images-source', OUT = 'public/images', WIDTHS = [400, 800, 1200, 1800];
const list = {};

await rm(OUT, {recursive: true, force: true});
await mkdir(OUT, {recursive: true});

for (const file of (await readdir(SRC)).sort()) {
  const name = path.parse(file).name;
  const image = sharp(path.join(SRC, file));
  const {width, height} = await image.metadata();
  const widths = WIDTHS.filter(w => w < width * 0.9).concat(width <= 1800 ? width : []);
  // AVIF for modern browsers, at each width
  for (const w of widths) await image.clone().resize(w).avif({quality: name === 'masterplan' ? 58 : 50, effort: 6}).toFile(`${OUT}/${name}-${w}.avif`);
  // one WebP for older browsers
  await image.clone().resize(Math.min(width, 1200)).webp({quality: 74}).toFile(`${OUT}/${name}.webp`);
  list[name] = [width, height, widths];
}

await sharp(path.join(SRC, 'villa-dusk.webp')).resize(1200, 630, {fit: 'cover'}).jpeg({quality: 80, mozjpeg: true}).toFile('public/share.jpg');
await writeFile('lib/images.json', JSON.stringify(list).replace(/\]\],/g, ']],\n') + '\n');
console.log(`${Object.keys(list).length} pictures ready`);
