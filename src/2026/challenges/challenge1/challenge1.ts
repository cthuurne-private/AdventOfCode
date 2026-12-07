import { countOccurrences } from "../../../lib/collections.js";
import { chooseDataLocation } from "../../../lib/datasource.js";
import { addStep } from "../../../lib/output.js";
import { data, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge1/data/data.txt";
const sampledataLocation: string = "../challenges/challenge1/data/sampledata.txt";

await loadData(chooseDataLocation(dataLocation, sampledataLocation));
console.log(data);

// --- Part 1 ---
const occurences: Map<number, number> = countOccurrences(data);
const top3: [number, number][] = topN(occurences, 3);
addStep("part1-steps", "Top 3: [ID, count]", top3);

const topIds: number[] = top3.map(([id]) => id);
const part1Result: string = product(topIds).toString();
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---
const bottom3: [number, number][] = bottomN(occurences, 3);
addStep("part2-steps", "Bottom 3: [ID, count]", bottom3);

const bottomIds: number[] = bottom3.map(([id]) => id);
const part2Result: string = product(bottomIds).toString();
document.getElementById("part2-result")!.textContent = part2Result;

function topN(counts: Map<number, number>, n: number): [number, number][] {
  const result: [number, number][] = [...counts.entries()].sort(([, countA], [, countB]) => countB - countA);
  return result.slice(0, n);
}

function bottomN(counts: Map<number, number>, n: number): [number, number][] {
  const result: [number, number][] = [...counts.entries()].sort(([, countA], [, countB]) => countA - countB);
  return result.slice(0, n);
}

function product(values: number[]): number {
  return values.reduce((product, id) => product * id, 1);
}
