import sharp from 'sharp';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

await mkdir('public/images/optimized', { recursive: true });
const inventory = [];
const assets = [
  { source: '1000667288.jpg', output: '1000667288.webp' },
  { source: '1000666717.jpg', output: '1000666717.webp' },
  { source: 'room 1.jpeg', output: 'room-1.webp' },
  { source: 'room 2.jpeg', output: 'room-2.webp' },
  { source: 'mess 1.jpeg', output: 'mess-1.webp' },
  { source: 'mess 2.jpeg', output: 'mess-2.webp' },
  { source: 'b 1.jpeg', output: 'b-1.webp' },
  { source: 'b 2.jpeg', output: 'b-2.webp' },
];

for (const { source, output } of assets) {
  const original = `public/images/originals/${source}`;
  const bytes = await readFile(original);
  const metadata = await sharp(bytes).metadata();
  const optimized = `public/images/optimized/${output}`;
  await sharp(bytes)
    .resize({ width: 1280, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(optimized);
  inventory.push({
    original,
    sha256: createHash('sha256').update(bytes).digest('hex'),
    bytes: bytes.length,
    width: metadata.width,
    height: metadata.height,
    optimized,
  });
}
await writeFile('ASSET-INVENTORY.json', JSON.stringify(inventory, null, 2) + '\n');
console.log('Preserved both originals and generated separate WebP copies.');
