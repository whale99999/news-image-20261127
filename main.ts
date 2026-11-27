// news-image-20261127 entry (Node 22, standard library only): the image
// "The World — Friday, 27 November 2026" sits beside this file as entry.png,
// and the program checks it against the gate and copies it unchanged to
// /output/entry.png (or MAKEFUN_OUTPUT_DIR when set). The gate takes a whole
// PNG of at most 1 MiB and 1024 by 1024 pixels; the program runs twice and
// both runs must write the same bytes, which a plain copy guarantees.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const here = new URL('./entry.png', import.meta.url);
const data = readFileSync(here);

// PNG signature: 89 50 4E 47 0D 0A 1A 0A.
const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!data.subarray(0, 8).equals(signature)) {
  throw new Error('entry.png is not a PNG');
}
if (data.length > 1048576) {
  throw new Error(`entry.png is ${data.length} bytes, over the 1 MiB limit`);
}
// Width and height live in the IHDR chunk (bytes 16..24, big-endian).
const width = data.readUInt32BE(16);
const height = data.readUInt32BE(20);
if (width > 1024 || height > 1024) {
  throw new Error(`entry.png is ${width}x${height}, over 1024x1024`);
}
// The file must end with the IEND chunk: 00 00 00 00 49 45 4E 44 AE 42 60 82.
const iend = Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (!data.subarray(data.length - 12).equals(iend)) {
  throw new Error('entry.png does not end with IEND');
}
// The first chunk after the signature must be IHDR, so a truncated or
// mislabelled file cannot pass as a whole PNG.
if (data.subarray(12, 16).toString('latin1') !== 'IHDR') {
  throw new Error('entry.png has no IHDR chunk');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');
copyFileSync(here, dest);
console.log(`wrote ${dest} (${width}x${height}, ${statSync(dest).size} bytes)`);
