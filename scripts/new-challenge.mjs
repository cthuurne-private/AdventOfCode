#!/usr/bin/env node
// Scaffold a new Advent of Code challenge from the templates in scripts/templates/.
// Usage: npm run new:challenge -- <year> <day>
//        npm run new:challenge -- <day>          (uses the current year)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildIndex } from "./build-index.mjs";

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, "..");
const templatesDir = join(here, "templates");

// Read + validate the year and day.
const args = process.argv.slice(2);
const [yearArg, dayArg] = args.length >= 2 ? args : [String(new Date().getFullYear()), args[0]];
const year = Number(yearArg);
const n = Number(dayArg);
if (!dayArg || !Number.isInteger(n) || n <= 0 || !Number.isInteger(year) || year < 2015) {
  console.error("Usage: npm run new:challenge -- <year> <day>   (or just <day> for the current year)");
  process.exit(1);
}

const yearDir = join(root, "src", String(year));
const challengeDir = join(yearDir, "challenges", `challenge${n}`);
const dataDir = join(challengeDir, "data");
const htmlFile = join(yearDir, "html", `challenge${n}.html`);

// Refuse to overwrite an existing challenge.
if (existsSync(challengeDir) || existsSync(htmlFile)) {
  console.error(`x Challenge ${year}/${n} already exists - aborting (no files changed).`);
  process.exit(1);
}

// Create the folder structure and empty input files.
mkdirSync(dataDir, { recursive: true });
mkdirSync(dirname(htmlFile), { recursive: true });
writeFileSync(join(dataDir, "data.txt"), "");
writeFileSync(join(dataDir, "sampledata.txt"), "");

// Render each template (replace __YEAR__ and __N__) and write the files.
const render = (file) =>
  readFileSync(join(templatesDir, file), "utf8").replaceAll("__YEAR__", String(year)).replaceAll("__N__", String(n));

writeFileSync(join(dataDir, "loaddata.ts"), render("loaddata.ts.tmpl"));
writeFileSync(join(challengeDir, `challenge${n}.ts`), render("challengeN.ts.tmpl"));
writeFileSync(htmlFile, render("challengeN.html.tmpl"));

// Add the new page to the overview.
buildIndex();

// Summary + next steps.
const rel = `src/${year}`;
console.log(`Scaffolded challenge ${year}/${n}:`);
console.log(`  ${rel}/challenges/challenge${n}/challenge${n}.ts`);
console.log(`  ${rel}/challenges/challenge${n}/data/loaddata.ts`);
console.log(`  ${rel}/challenges/challenge${n}/data/data.txt  (empty)`);
console.log(`  ${rel}/challenges/challenge${n}/data/sampledata.txt  (empty)`);
console.log(`  ${rel}/html/challenge${n}.html`);
console.log("  src/index.html  (updated)");
console.log("");
console.log("Next: paste your puzzle input into data/data.txt, then run `npm run tsc`.");
