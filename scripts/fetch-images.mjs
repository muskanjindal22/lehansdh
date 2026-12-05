#!/usr/bin/env node
/**
 * Downloads Phillip Lehans' photographs into src/assets/images/<gallery>/<name>.jpg
 * so the site never hotlinks. Safe to re-run: existing files are skipped
 * unless you pass --force.
 *
 *   npm run fetch-images
 *   npm run fetch-images -- --force
 *
 * NOTE: never add images from images.remixer.ai — those are AI placeholders
 * from the old site builder, not Phillip's work.
 */
import { mkdir, writeFile, access } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = 'https://images.int.dreamhosters.ai/account-76248/';
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'assets', 'images');
const FORCE = process.argv.includes('--force');

/**
 * [gallery folder, remote file, local file name]
 * Galleries were assigned by what each photograph actually shows; see the
 * "Image re-mapping" section of README.md for the differences from the brief.
 */
export const IMAGES = [
  // Art and Books
  ['art-books', '8b570563e442643d.jpg', 'pinhole-seascape-figures.jpg'], // Home hero
  ['art-books', '46a4b33a7429e2b1.jpg', 'these-hamptons-book-cover.jpg'],
  ['art-books', '03fbaf5462f45310.jpg', 'village-beaches-book-cover.jpg'],
  ['art-books', '8f0a103006248358.jpg', 'village-beaches-2020-01.jpg'],
  ['art-books', 'aa968d5f36a6c949.jpg', 'village-beaches-2020-02.jpg'],
  ['art-books', 'fe3d8c16e008f235.jpg', 'village-beaches-2020-03.jpg'],
  ['art-books', '0ef3dd81c510ec8f.jpg', 'village-beaches-2020-04.jpg'],
  ['art-books', '1bfff5019a6e1242.jpg', 'village-beaches-2020-05.jpg'],
  ['art-books', '0c03e0ea63e1e3c1.jpg', 'village-beaches-2020-06.jpg'],
  ['art-books', 'effeddcce6923d25.jpg', 'village-beaches-2020-07.jpg'],
  ['art-books', 'b145bdbe7af1bd28.jpg', 'village-beaches-2020-08.jpg'],
  ['art-books', '1338d66b5897f3a8.jpg', 'village-beaches-2020-09.jpg'],
  ['art-books', '7f99c6a7478582ab.jpg', 'village-beaches-2020-10.jpg'],
  // Portraits and People
  ['portraits-people', 'e5feb7e26ca01709.jpg', 'studio-portrait-seated.jpg'],
  ['portraits-people', '121e9e0b72651066.jpg', 'window-light-portrait.jpg'],
  ['portraits-people', 'd0bbe50b41c149c8.jpg', 'character-portrait-2024.jpg'],
  ['portraits-people', '977e3d840d774fdf.jpg', 'portrait-session.jpg'],
  ['portraits-people', '909a1c42ebdc3030.jpg', 'isaac-boots.jpg'],
  // Weddings and Engagements
  ['weddings-engagements', '959fbea58835ff5c.jpg', 'wedding-party-steps.jpg'],
  ['weddings-engagements', 'bf93b89f257c0e4f.jpg', 'candlelit-kiss.jpg'],
  // Lifestyle and Events
  ['lifestyle-events', 'eb9cbaac78a257b8.jpg', 'beach-celebration-surfboard.jpg'],
  ['lifestyle-events', '0c420040a7ef2b05.jpg', 'mural-portrait.jpg'],
  // Homes and Gardens
  ['homes-gardens', '8710dd57e174ed90.jpg', 'jewish-center-east-hampton.jpg'],
  // Brands and Business
  ['brands-business', 'e8537303e1cad3c1.jpg', 'marc-jacobs-for-vogue.jpg'],
  ['brands-business', '8cc00ff9726d8907.jpg', 'fragrance-still-life.jpg'],
  // Music and Theater
  ['music-theater', 'f89361b7d9478254.jpg', 'wyclef-jean.jpg'],
  ['music-theater', 'a779612ad1a49dd3.jpg', 'acoustic-guitarist.jpg'],
  // About / Contact
  ['about', '040771abe85d9cb5.jpg', 'phillip-lehans-portrait.jpg'],
  ['about', '1e034fb2df5eea43.jpg', 'phillip-lehans-at-work.jpg'],
  ['about', 'a3bc7c175d424cca.jpg', 'gallery-exhibition.jpg'],
];

const exists = (p) => access(p).then(() => true, () => false);

async function download([folder, remote, local]) {
  const dest = join(ROOT, folder, local);
  if (!FORCE && (await exists(dest))) return { dest, status: 'skipped' };
  const res = await fetch(BASE + remote);
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} for ${BASE + remote}`);
  const type = res.headers.get('content-type') ?? '';
  if (!type.startsWith('image/')) throw new Error(`Not an image (${type}) for ${BASE + remote}`);
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, Buffer.from(await res.arrayBuffer()));
  return { dest, status: 'downloaded' };
}

let failed = 0;
// Small concurrency pool so we don't hammer the host.
const queue = [...IMAGES];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const item = queue.shift();
      try {
        const { dest, status } = await download(item);
        console.log(`${status.padEnd(10)} ${dest.replace(ROOT + '/', '')}`);
      } catch (err) {
        failed++;
        console.error(`FAILED     ${item[0]}/${item[2]}: ${err.message}`);
      }
    }
  }),
);

console.log(`\n${IMAGES.length - failed}/${IMAGES.length} images ready in src/assets/images/`);
if (failed) process.exit(1);
