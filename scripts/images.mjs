// Resizes everything in images-src/ to WebP in public/images/ and records the
// dimensions plus a tiny inline blur placeholder in src/generated/images.json.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'images-src';
const OUT = 'public/images';
const WIDTHS = [480, 960, 1600];

await rm(OUT, { recursive: true, force: true });
const manifest = {};
const files = (await readdir(SRC, { recursive: true })).filter((f) => /\.(png|jpe?g|webp|avif)$/i.test(f)).sort();

for (const file of files) {
  const key = file.replace(/\.\w+$/, '').split(path.sep).join('/');
  if (manifest[key]) throw new Error(`Two source images share the name "${key}"`);
  // autoOrient applies the EXIF rotation that phone photos rely on.
  const { data, info } = await sharp(path.join(SRC, file)).autoOrient().toBuffer({ resolveWithObject: true });
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, info.width)))];
  await mkdir(path.dirname(path.join(OUT, key)), { recursive: true });
  for (const width of widths) {
    await sharp(data).resize({ width }).webp({ quality: 80 }).toFile(path.join(OUT, `${key}-${width}.webp`));
  }
  const blur = await sharp(data).resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
  manifest[key] = {
    width: info.width,
    height: info.height,
    widths,
    blur: `data:image/webp;base64,${blur.toString('base64')}`,
  };
}

await mkdir('src/generated', { recursive: true });
await writeFile('src/generated/images.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`Processed ${files.length} images`);
