/* ---------------------------------------------------------------------------
   Shared puzzle-input helpers for Advent of Code (all years).

   These cover the parts that are identical for every day: fetching the file,
   normalizing line endings, and the common ways of splitting the text.
   The day-specific parsing (turning lines into ranges, grids of a custom
   type, etc.) stays in each challenge's own loaddata.ts.

   Usage from a challenge's data/loaddata.ts (src/<year>/challenges/challengeN/data/):
      import { fetchInput, sections, lines } from "../../../../lib/input.js";
      const text = await fetchInput(new URL("./data.txt", import.meta.url));
--------------------------------------------------------------------------- */

/**
 * Fetch a data file and return its text with `\r\n` normalized to `\n`.
 * The single place in the project that touches the network.
 *
 * Pass `new URL("./data.txt", import.meta.url)` so the path resolves relative
 * to the compiled module, regardless of which HTML page loaded it.
 */
export async function fetchInput(url: string | URL): Promise<string> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch input (${url}): ${response.status} ${response.statusText}`);
  }
  const text = await response.text();
  return text.replace(/\r\n/g, "\n");
}

/** Normalize line endings (safe to call on raw test strings too). */
function normalize(text: string): string {
  return text.replace(/\r\n/g, "\n");
}

/**
 * Split into blank-line-separated sections: `"a\n\nb"` -> `["a", "b"]`.
 * Useful when the input has multiple blocks (e.g. ranges, then ids).
 */
export function sections(text: string): string[] {
  return normalize(text)
    .trim()
    .split(/\n{2,}/);
}

/** Trim, then split into lines: `"a\nb\n"` -> `["a", "b"]`. */
export function lines(text: string): string[] {
  return normalize(text).trim().split("\n");
}

/** Every integer in the text, in order (handles negatives): `"x=3, y=-7"` -> `[3, -7]`. */
export function numbers(text: string): number[] {
  return [...normalize(text).matchAll(/-?\d+/g)].map((m) => Number(m[0]));
}

/** A character grid: `"ab\ncd"` -> `[["a","b"], ["c","d"]]`. */
export function toGrid(text: string): string[][] {
  return lines(text).map((line) => [...line]);
}

function transpose<T>(grid: T[][]): T[][] {
  return [];
}
