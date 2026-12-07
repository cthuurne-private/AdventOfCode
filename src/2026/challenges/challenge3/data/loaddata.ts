import { fetchInput, lines, toGrid } from "../../../../lib/input.js";

// Default parse: one entry per line. Adjust to the puzzle's shape
// (e.g. sections(), numbers(), toGrid(), or a custom type).
export let grid: string[][] = [];

export async function loadData(fileLocation: string): Promise<void> {
  try {
    const text = await fetchInput(fileLocation);
    grid = toGrid(text);
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}
