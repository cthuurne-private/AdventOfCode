/* ---------------------------------------------------------------------------
   Shared output helpers for Advent of Code (all years).

   Show intermediate results on the puzzle page, next to the final answer.
   Add an element to the HTML page, e.g. under the Part One <output>:
      <pre id="part1-steps"></pre>

   Usage from a challenge (src/<year>/challenges/challengeN/challengeN.ts):
      import { addStep } from "../../../lib/output.js";
      addStep("part1-steps", "top 3", top3);
--------------------------------------------------------------------------- */

/**
 * Append one line `label: value` to the element with id `targetId`
 * (best used on a <pre>, so the line breaks are kept).
 * Also logs the raw value to the console, where you can expand it.
 */
export function addStep(targetId: string, label: string, value: unknown): void {
  console.log(`${label}:`, value);

  const target = document.getElementById(targetId);
  if (!target) {
    console.warn(`addStep: no element with id "${targetId}" on this page.`);
    return;
  }
  target.textContent += `${label}: ${toDisplay(value)}\n`;
}

/**
 * Turn any value into readable text. Strings stay as-is; everything else goes
 * through JSON.stringify, with `Map` and `Set` converted to arrays first
 * (plain JSON.stringify would show them as `{}`).
 */
function toDisplay(value: unknown): string {
  if (typeof value === "string") {
    return value;
  }
  return JSON.stringify(value, (_key, v) => {
    if (v instanceof Map) return [...v.entries()];
    if (v instanceof Set) return [...v];
    if (typeof v === "bigint") return v.toString();
    return v;
  });
}