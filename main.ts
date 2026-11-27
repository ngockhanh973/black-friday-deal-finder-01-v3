// Deal Passport III — the hand-in program. Node 22, standard library only.
// What it does, in order: work out the repo root from this file's own path
// (Node 22 loads .ts as ESM, so __dirname is gone), read the output folder
// from MAKEFUN_OUTPUT_DIR ("/output" on the grader), refuse to run unless
// app/ holds an index.html and screenshots/ holds 3 or 4 shots, copy both
// folders into the output folder as they are, then write dossier.json with
// the kit's buildDossier so the judge sees exactly what the scorer rebuilds.
// Nothing is generated, fetched, or rewritten at hand-in time.
//
// Local run: MAKEFUN_OUTPUT_DIR=out node main.ts (make the out folder first).

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const repoRoot = dirname(resolve(process.argv[1] ?? "main.ts"));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const siteDir = join(repoRoot, "app");
const shotsDir = join(repoRoot, "screenshots");

function requireDir(path, label) {
  if (!existsSync(path)) throw new Error(label + " is missing: " + path);
  if (!statSync(path).isDirectory()) throw new Error(label + " is not a directory: " + path);
}

function handIn() {
  requireDir(siteDir, "app/");
  requireDir(shotsDir, "screenshots/");
  if (!existsSync(join(siteDir, "index.html"))) throw new Error("app/index.html is missing");
  const shots = readdirSync(shotsDir).filter((n) => !n.startsWith("."));
  if (shots.length < 3 || shots.length > 4) throw new Error("want 3 or 4 screenshots, saw " + shots.length);

  mkdirSync(outDir, { recursive: true });
  cpSync(siteDir, join(outDir, "app"), { recursive: true });
  cpSync(shotsDir, join(outDir, "screenshots"), { recursive: true });

  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  });
  const dossierPath = join(outDir, "dossier.json");
  writeFileSync(dossierPath, dossier);

  const siteFiles = readdirSync(siteDir);
  console.log("hand-in: " + siteFiles.length + " app files, " + shots.length + " screenshots, dossier " + dossier.length + " bytes at " + dossierPath);
}

handIn();
