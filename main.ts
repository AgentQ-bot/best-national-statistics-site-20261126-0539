// Hand-in program for the Japan statistics site (Node 22, standard library
// only). The site itself is the app/ folder beside this file: plain static
// files with no build step and no network access. This program copies app/
// and screenshots/ into the output directory and writes dossier.json there
// with the vendored make.fun library, which must stay byte-identical to the
// kit's copy. Outside the grader, MAKEFUN_OUTPUT_DIR replaces /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const root = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
cpSync(join(root, "app"), join(outDir, "app"), { recursive: true });
mkdirSync(join(outDir, "screenshots"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(outDir, "screenshots"), { recursive: true });
}

// Caps mirror the scorer's limits: 4 screenshots of at most 256 KiB, app/
// within 993 entries and 16 MiB, dossier text capped at 160 KiB.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log(`dossier.json written (${dossier.length} bytes)`);
