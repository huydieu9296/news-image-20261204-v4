// news-image-20261204, variant 4 ("surplus" angle) — Node 22, stdlib only.
//
// The entry is a newspaper front page summing up Friday 4 December 2026.
// The picture ships next to this file as entry.png; this program copies it
// byte-for-byte to /output/entry.png. It touches no network, so every run
// writes the same bytes.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));

// Local pre-flight check: warn on stderr when the bundled picture would
// break the gate's limits (at most 1 MiB, at most 1024x1024, a whole PNG
// or JPEG). The gate itself still decides; this only flags a problem early.
for (const problem of checkPicture(join(here, 'entry.png'))) {
  console.error(problem);
}

// Front-page manifest for this variant: the five stories the picture leads
// with, printed on stdout so a local run shows the page's contents without
// opening the image. The list is data only; the picture itself is untouched.
const frontPage: ReadonlyArray<{ slug: string; headline: string }> = [
  { slug: 'oil-surplus', headline: 'IEA sees oil surplus as Brent slides to ~$92' },
  { slug: 'kim-visit', headline: 'Kim leaves China by train after state visit' },
  { slug: 'india-parliament', headline: 'India clears an 850-seat Parliament' },
  { slug: 'epstein-bill', headline: 'Epstein bill waits on Trump’s desk' },
  { slug: 'kyiv-refineries', headline: 'Kyiv hits back at refineries' },
];

printManifest();

/** One stdout line per story plus the gate limits this picture must meet. */
function printManifest(): void {
  for (const story of frontPage) {
    console.log(`story: ${story.slug} — ${story.headline}`);
  }
  console.log('gate: at most 1024x1024, at most 1048576 bytes, PNG or JPEG');
}

/** Gate-limit problems for the picture at `path`; empty when it is fine. */
function checkPicture(path: string): string[] {
  const found: string[] = [];
  const bytes = statSync(path).size;
  if (bytes > 1048576) {
    found.push(`picture cap: entry.png is ${bytes} bytes (max 1048576)`);
  }
  const head = readFileSync(path).subarray(0, 33);
  const size = pngSize(head) ?? jpegSize(head);
  if (size === null) {
    found.push('picture: entry.png is neither a PNG nor a JPEG');
  } else if (size.width > 1024 || size.height > 1024) {
    found.push(
      `picture cap: entry.png is ${size.width}x${size.height} pixels (max 1024x1024)`,
    );
  }
  return found;
}

/** Width and height from a PNG's IHDR chunk, or null when it is not a PNG. */
function pngSize(head: Buffer): { width: number; height: number } | null {
  const magic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (head.length < 24 || !magic.every((v, i) => head[i] === v)) return null;
  if (head.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

/** Width and height from a JPEG's first frame header, or null when not a JPEG. */
function jpegSize(head: Buffer): { width: number; height: number } | null {
  if (head.length < 3 || head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) {
    return null;
  }
  let at = 2;
  while (at + 9 <= head.length && head[at] === 0xff) {
    const marker = head[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (
      marker >= 0xc0 &&
      marker <= 0xcf &&
      marker !== 0xc4 &&
      marker !== 0xc8 &&
      marker !== 0xcc
    ) {
      return { width: head.readUInt16BE(at + 7), height: head.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + head.readUInt16BE(at + 2);
  }
  return null;
}

/** Compact description of the bundled picture: format, pixels, bytes. */
function summarizePicture(path: string): string {
  const bytes = statSync(path).size;
  const head = readFileSync(path).subarray(0, 33);
  const size = pngSize(head) ?? jpegSize(head);
  if (size === null) return `picture check: ${path} is neither PNG nor JPEG`;
  const kind = head[0] === 0x89 ? 'PNG' : 'JPEG';
  return `picture check: ${kind} ${size.width}x${size.height}, ${bytes} bytes`;
}

console.log(summarizePicture(join(here, 'entry.png')));
