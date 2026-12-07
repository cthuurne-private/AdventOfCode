# Advent of Code — TypeScript

My solutions to [Advent of Code](https://adventofcode.com), written in TypeScript and
run in the browser. One repo for every year.

| Year | Status |
|---|---|
| [2026](https://adventofcode.com/2026) | in progress |
| [2025](https://adventofcode.com/2025) | on hold |

## Layout

```
src/
  index.html              # overview of all years and days (generated, see below)
  assets/
    styles.css            # shared theme for every page
  lib/
    input.ts              # shared fetch + parsing helpers
  <year>/                 # one folder per year, e.g. 2025/, 2026/
    challenges/
      challengeN/
        data/
          data.txt        # puzzle input
          sampledata.txt  # the worked example
          loaddata.ts     # fetches + parses input via lib/input, exports parsed data
        challengeN.ts     # Part 1 & Part 2 logic
    html/
      challengeN.html     # puzzle text + compiled module
  tsconfig.json
scripts/
  new-challenge.mjs       # scaffolds a new challenge (see below)
  build-index.mjs         # regenerates src/index.html
  templates/              # the files new-challenge.mjs renders
dist/js/<year>/           # compiled output (tsc)
```

## Scaffolding a new challenge

Generate the folder structure, loader, entry stub, and HTML page for a day:

```bash
npm run new:challenge -- 2026 2
```

Leave out the year to use the current one (`npm run new:challenge -- 2`).

This creates `src/2026/challenges/challenge2/` (with `data/loaddata.ts`, a
`challenge2.ts` stub, and empty input files) and `src/2026/html/challenge2.html`, and
adds the day to `src/index.html`. It refuses to overwrite a challenge that already
exists. A new year needs no setup: its folder is created on the first scaffold.

After pasting a puzzle title into a page's `<h1>`, run `npm run index` to show it in
the overview.

## Build & run

```bash
npm install
npm run tsc           # compile in watch mode -> dist/js
npm start             # serve the repo and open the overview page
```

Open a day from the overview and check the dev console (F12) for the output.

## A note on AI help

I'm solving these myself. AI assistance in this repo is configured to give
**hints** (data structures, types, algorithmic approaches) — not full solutions.
See [.claude/CLAUDE.md](.claude/CLAUDE.md).
