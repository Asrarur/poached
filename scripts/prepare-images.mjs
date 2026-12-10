// One-time image preparation.
//  - Compresses viz renders from "RENDERS COMPILED_POACHED" into WebP
//    (thumbs at 1000px, large at 1920px). Originals are never modified.
//  - Downloads generic placeholder architecture photos for the projects page
//    and the 12-image project detail gallery.
// Run with: npm run images

import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { vizAllRenders } from '../src/data/viz.js';
import { projects } from '../src/data/projects.js';

const root = path.resolve(import.meta.dirname, '..');
const srcDir = path.join(root, 'RENDERS COMPILED_POACHED');
const vizOut = path.join(root, 'public', 'images', 'viz');
const vizLargeOut = path.join(vizOut, 'large');
const projOut = path.join(root, 'public', 'images', 'projects');

const placeholderPhotos = [
  'photo-1600585154340-be6161a56a0c',
  'photo-1600596542815-ffad4c1539a9',
  'photo-1487958449943-2429e8be8625',
  'photo-1511818966892-d7d671e672a2',
  'photo-1512917774080-9991f1c4c750',
  'photo-1600607687939-ce8a6c25118c',
  'photo-1600566753376-12c8ab7fb75b',
  'photo-1600585154526-990dced4db0d',
  'photo-1600573472591-ee6b68d14c68',
  'photo-1545324418-cc1a3fa10c00',
  'photo-1503387762-592deb58ef4e',
  'photo-1486406146926-c627a92ad1ab',
];

const exists = async (p) => {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
};

await fs.mkdir(vizLargeOut, { recursive: true });
await fs.mkdir(projOut, { recursive: true });

let vizDone = 0;
for (const item of vizAllRenders) {
  const thumbPath = path.join(vizOut, `${item.slug}.webp`);
  const largePath = path.join(vizLargeOut, `${item.slug}.webp`);
  if ((await exists(thumbPath)) && (await exists(largePath))) continue;

  const input = path.join(srcDir, item.file);
  if (!(await exists(thumbPath))) {
    await sharp(input).resize({ width: 1000, withoutEnlargement: true }).webp({ quality: 78 }).toFile(thumbPath);
  }
  if (!(await exists(largePath))) {
    await sharp(input).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(largePath);
  }
  vizDone++;
}
console.log(`viz: processed ${vizDone} new renders (${vizAllRenders.length} total).`);

async function downloadOrPlaceholder(photoId, outPath, shade) {
  if (await exists(outPath)) return 'cached';
  const url = `https://images.unsplash.com/${photoId}?w=1600&q=80&fm=jpg`;
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    await sharp(buf).resize({ width: 1600, withoutEnlargement: true }).jpeg({ quality: 78, mozjpeg: true }).toFile(outPath);
    return 'downloaded';
  } catch (err) {
    await sharp({ create: { width: 1600, height: 1000, channels: 3, background: { r: shade, g: shade, b: shade } } })
      .jpeg({ quality: 70 })
      .toFile(outPath);
    return `placeholder (${err.message})`;
  }
}

for (const [i, project] of projects.entries()) {
  const out = path.join(projOut, `${project.id}.jpg`);
  const status = await downloadOrPlaceholder(placeholderPhotos[i % placeholderPhotos.length], out, 200 - i * 12);
  console.log('proj ', project.id, status);
}

for (let i = 0; i < 12; i++) {
  const out = path.join(projOut, `gallery-${String(i + 1).padStart(2, '0')}.jpg`);
  const status = await downloadOrPlaceholder(placeholderPhotos[i], out, 195 - i * 6);
  console.log('gallery', i + 1, status);
}

console.log('Done.');
