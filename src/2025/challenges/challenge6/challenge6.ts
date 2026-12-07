import { data, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge6/data/data.txt";
const sampledataLocation: string = "../challenges/challenge6/data/sampledata.txt";

await loadData(sampledataLocation);
console.log(data);

// --- Part 1 ---
// TODO: solve Part 1 (see the puzzle text in html/challenge6.html).
const part1Result: string = "TODO";
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---
// TODO: solve Part 2.
const part2Result: string = "TODO";
document.getElementById("part2-result")!.textContent = part2Result;
