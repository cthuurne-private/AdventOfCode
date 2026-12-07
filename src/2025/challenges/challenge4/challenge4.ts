import { data, loadData } from "./data/loaddata.js";
import { findAccessibleRolls } from "./neighbours.js";
import { renderGrid } from "./utilities.js";

const dataLocation: string = "../challenges/challenge4/data/data.txt";
const sampledataLocation: string = "../challenges/challenge4/data/sampledata.txt";

await loadData(dataLocation);
const gridCopy = data.map((row) => [...row]);

// --- Part 1 ---
let part1Result: number = 0;

const removed = findAccessibleRolls(gridCopy);
part1Result = removed.length;

document.getElementById("part1-result")!.textContent = part1Result.toString();

// --- Part 2 ---
let gridCopyPart2 = data.map((row) => [...row]);
let part2Result: number = 0;
let round: number = 1;

let removedPart2 = findAccessibleRolls(gridCopyPart2);
while (removedPart2.length > 0) {
  console.log(`Round ${round} => Removed rolls: ${removedPart2.length}`);

  part2Result += removedPart2.length;

  for (const [x, y] of removedPart2) {
    gridCopyPart2[x][y] = "x";
  }
  round++;

  removedPart2 = findAccessibleRolls(gridCopyPart2);
}

renderGrid(gridCopyPart2, "resultInput");
document.getElementById("part2-result")!.textContent = part2Result.toString();
