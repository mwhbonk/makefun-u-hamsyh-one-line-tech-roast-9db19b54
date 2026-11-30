// A One-Line Tech Roast entry (Node 22, standard library only): its roast is
// the joke.txt beside this file, and the program copies it to
// /output/entry.txt. The gate takes UTF-8 text of 1 to 160 characters that is
// not only white space, and the judge reads exactly the bytes copied, so
// write no line end you do not mean to show.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(new URL('./joke.txt', import.meta.url), join(outDir, 'entry.txt'));
