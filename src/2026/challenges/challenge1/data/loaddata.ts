import { fetchInput, lines, numbers } from "../../../../lib/input.js";

// Default parse: one entry per line. Adjust to the puzzle's shape
// (e.g. sections(), numbers(), toGrid(), or a custom type).
export let data: number[] = [];

export async function loadData(fileLocation: string): Promise<void> {
  try {
    const text = await fetchInput(fileLocation);
    data = numbers(text);
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}
