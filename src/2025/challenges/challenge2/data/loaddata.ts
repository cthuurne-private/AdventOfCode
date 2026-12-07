import { fetchInput } from "../../../../lib/input.js";
import { IdRange } from "../range.js";

export let ranges: IdRange[] = [];
export { loadData };

async function loadData(fileLocation: string): Promise<void> {
  try {
    const text: string = await fetchInput(fileLocation);
    const rangeStrings: string[] = text.trim().split(",");

    //Use destructuring + Number conversion when splitting, then push an object.
    for (const range of rangeStrings) {
      const [start, end] = range.split("-").map(Number);
      ranges.push({ start, end });
    }
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}
