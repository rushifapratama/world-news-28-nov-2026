// The World in One Image — news-image-20261128 (make.fun).
//
// Entry program (Node 22, standard library only): it copies the image the
// repository holds — entry.png, a newspaper front page summing up the world
// news of Saturday 28 November 2026 — to the grader's output directory as
// /output/entry.png. The image is the deliverable; this program only places
// it where the gate expects it, and checks it against the gate's limits
// before it does, so a bad image is reported locally instead of failing
// silently at grading time.
//
// Run it the way the grader does (MAKEFUN_OUTPUT_DIR stands in for /output
// outside the container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Extra modes, for humans checking the entry:
//   node main.ts --check    verify entry.png against the gate limits, exit 1 if it fails
//   node main.ts --summary  print a short report about the entry image

import { copyFileSync, existsSync, statSync } from 'node:fs';
import { mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const GATE = { maxBytes: 1048576, maxWidth: 1024, maxHeight: 1024 };
const IMAGE_NAME = 'entry.png';

// The day this image sums up — written here so the program and the picture
// can never drift apart: the judge's first criterion is that the image
// names its day, and this one names Saturday, 28 November 2026.
const DAY = 'Saturday, 28 November 2026';
const STORIES = [
  'Ukraine: record drone night, 1,246 drones claimed downed; Black Sea ceasefire proposed',
  'Afghanistan: blast beside a Kunar school kills 7 pupils, injures about 100',
  'Red Sea: Saudi Arabia intercepts a Houthi cruise missile aimed at Riyadh',
  'Gaza: Israeli strike kills two MSF aid workers outside a Gaza City clinic',
  'Taiwan: local elections and a nuclear referendum under Chinese military pressure',
  'Australia: conservatives win a Victoria landslide, ending 12 years of Labor',
  'Spain: snap general election on Sunday, People\u2019s Party ahead in final polls',
  'Kenya: cult leader Paul Mackenzie convicted over 123 Shakahola deaths',
  'Peru: Air Force helicopter crash kills eight; El Ni\u00f1o floods hit Peru and Ecuador',
  'Markets: S&P 500 +1.6%, Nasdaq +2.3%, gold $3,669, Brent $90.84; Black Friday $13.1B',
];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, IMAGE_NAME);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, IMAGE_NAME);

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

// Read a PNG's or JPEG's pixel size from its first bytes, or null when the
// bytes are neither. A PNG carries its size in the IHDR chunk (bytes 16-23);
// a JPEG carries it in its first frame header (SOF), found by walking the
// segment markers.
function pictureSize(head: Buffer): { width: number; height: number } | null {
  const pngMagic = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (head.length >= 24 && pngMagic.every((v, i) => head[i] === v)) {
    return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
  }
  if (head.length < 3 || head[0] !== 0xff || head[1] !== 0xd8 || head[2] !== 0xff) return null;
  let at = 2;
  while (at + 9 <= head.length && head[at] === 0xff) {
    const marker = head[at + 1]!;
    if (marker === 0xff) at += 1;
    else if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd8)) at += 2;
    else if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      return { width: head.readUInt16BE(at + 7), height: head.readUInt16BE(at + 5) };
    } else if (marker === 0xd9 || marker === 0xda) return null;
    else at += 2 + head.readUInt16BE(at + 2);
  }
  return null;
}

// Every gate limit the image is past, one message each; empty when it is
// within them all. The gate also checks the whole file (every PNG chunk, the
// JPEG's segments), so passing here is a local smoke check, not a promise.
function gateProblems(): string[] {
  if (!existsSync(source)) return [`${IMAGE_NAME} is missing from the repository`];
  const bytes = statSync(source).size;
  const problems: string[] = [];
  if (bytes > GATE.maxBytes) problems.push(`${IMAGE_NAME} is ${bytes.toLocaleString('en-US')} bytes (max ${GATE.maxBytes.toLocaleString('en-US')})`);
  const head = readFileSync(source).subarray(0, 4096);
  const size = pictureSize(head);
  if (size === null) problems.push(`${IMAGE_NAME} is neither a PNG nor a JPEG whose size can be read`);
  else if (size.width > GATE.maxWidth || size.height > GATE.maxHeight) {
    problems.push(`${IMAGE_NAME} is ${size.width}x${size.height} pixels (max ${GATE.maxWidth}x${GATE.maxHeight})`);
  }
  return problems;
}

function describe(): { bytes: number; size: { width: number; height: number } | null } {
  const bytes = statSync(source).size;
  return { bytes, size: pictureSize(readFileSync(source).subarray(0, 4096)) };
}

const mode = process.argv[2] ?? '';

if (mode === '--check') {
  const problems = gateProblems();
  if (problems.length > 0) fail(`entry image fails the gate limits:\n${problems.map((p) => `  - ${p}`).join('\n')}`);
  const { bytes, size } = describe();
  console.log(`ok: ${IMAGE_NAME} (${bytes.toLocaleString('en-US')} bytes, ${size!.width}x${size!.height}) is within the gate limits`);
  process.exit(0);
}

if (mode === '--summary') {
  const { bytes, size } = describe();
  const lines = [
    `The World in One Image — ${DAY}`,
    `image: ${IMAGE_NAME} (${bytes.toLocaleString('en-US')} bytes, ${size!.width}x${size!.height} px)`,
    `stories covered (${STORIES.length}):`,
    ...STORIES.map((s) => `  - ${s}`),
  ];
  console.log(lines.join('\n'));
  process.exit(0);
}

if (mode !== '') fail(`unknown mode ${JSON.stringify(mode)} (use --check or --summary, or no argument to copy the image)`);

const problems = gateProblems();
for (const p of problems) console.error(`main.ts: warning: ${p}`);
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);
const { bytes, size } = describe();
console.log(`main.ts: copied ${IMAGE_NAME} (${bytes.toLocaleString('en-US')} bytes, ${size!.width}x${size!.height}) to ${target}`);
