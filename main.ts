// Entry program for make.fun bounty news-image-20261127.
// The artwork lives beside this file as entry.png (1024x1024 PNG,
// "The World in One Day — Friday, 27 November 2026"). The program's
// only job is to place those exact bytes at the output path the
// grader reads: /output/entry.png. When MAKEFUN_OUTPUT_DIR is set
// (local runs outside the grader container) it stands in for /output.

import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const source = new URL('./entry.png', import.meta.url);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

// Local runs may point at a directory that does not exist yet;
// the grader's /output always does. Create it either way.
mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

// Guard the copy: the judge must see exactly the bytes in this repo,
// so fail loudly if the written file is not the same size as the source.
if (statSync(target).size !== statSync(source).size) {
  throw new Error('entry.png copy size mismatch');
}
