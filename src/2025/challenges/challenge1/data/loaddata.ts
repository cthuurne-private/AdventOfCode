import { fetchInput } from "../../../../lib/input.js";
import type { Direction, Rotation } from "../rotation.js";

export let array: Rotation[] = [];

async function loadData(fileLocation: string): Promise<void> {
  try {
    const text = await fetchInput(fileLocation);
    const lines = text.trim().split("\n");

    for (const line of lines) {
      let rotation: Rotation = parseRotation(line);
      array.push(rotation);
    }
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}

function parseRotation(line: string): Rotation {
  return { direction: line[0] as Direction, distance: Number(line.slice(1)) };
}

export { loadData };
