import { fetchInput, lines } from "../../../../lib/input.js";

export let banks: string[] = [];

export async function loadData(fileLocation: string): Promise<void> {
  try {
    const text = await fetchInput(fileLocation);
    banks = lines(text).map((line) => line.replace(/,$/, ""));
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}
