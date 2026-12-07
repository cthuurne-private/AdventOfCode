import { chooseDataLocation } from "../../../lib/datasource.js";
import { data, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge4/data/data.txt";
const sampledataLocation: string = "../challenges/challenge4/data/sampledata.txt";

// The header toggle picks the file: ?data=puzzle (default) or ?data=sample.
await loadData(chooseDataLocation(dataLocation, sampledataLocation));
console.log(data);

// --- Part 1 ---
// TODO: solve Part 1 (see the puzzle text in src/2026/html/challenge4.html).
const part1Result: string = "TODO";
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---
// TODO: solve Part 2.
const part2Result: string = "TODO";
document.getElementById("part2-result")!.textContent = part2Result;
