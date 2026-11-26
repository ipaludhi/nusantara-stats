// Nusantara Stats — the hand-in program.
//
// Node 22, standard library only. It copies the finished site (app/)
// and its screenshots into the grader's output directory and writes
// dossier.json, the summary the judge reads, with make.fun's vendored
// library. It never deletes the output directory itself: the grader
// mounts /output read-only for the program's own user, so removing it
// would fail the run. Run it twice and the bytes must match.
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Create the output directory if it is missing; never remove it.
mkdirSync(out, { recursive: true });

// The site itself: plain static files, no build step.
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });

// The screenshots, taken from the site running in a browser.
// The gate needs 3 or 4 of them: fail loudly here, with the reason,
// rather than handing in an entry the scorer would refuse.
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}
const shots = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.'));
if (shots.length < 3 || shots.length > 4) {
  throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
}

// The dossier must be byte for byte what the vendored library writes
// from these files, so the scorer can compare it with its own copy.
// The caps mirror the gate: at most 4 screenshots of 256 KiB, app/
// at most 993 files and 16 MiB.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
