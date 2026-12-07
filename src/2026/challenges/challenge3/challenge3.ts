import { chooseDataLocation } from "../../../lib/datasource.js";
import { grid, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge3/data/data.txt";
const sampledataLocation: string = "../challenges/challenge3/data/sampledata.txt";

await loadData(chooseDataLocation(dataLocation, sampledataLocation));
console.log(grid);

const gridRows = grid.length;
const gridColumns = grid[0].length;

// --- Part 1 ---
// Plan: behandel elk # als de linkerbovenhoek van het vierkant. Dan tel je elk mogelijk vierkant maximaal 1 keer.
let totalCountCubes = 0;

for (let row = 0; row < gridRows; row++) {
  for (let column = 0; column < gridColumns; column++) {
    if (grid[row][column] !== "#") {
      continue;
    }
    let maxRow = gridRows - row;
    let maxHeigth = gridColumns - column;
    let maxLength = Math.min(maxRow, maxHeigth);

    for (let size = 1; size < maxLength; size++) {
      if (isTree(row, column + size) && isTree(row + size, column) && isTree(row + size, column + size)) {
        totalCountCubes++;
      }
    }
  }
}
console.log(totalCountCubes);

const part1Result: string = totalCountCubes.toString();
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---
// TODO: solve Part 2.
const part2Result: string = "TODO";
document.getElementById("part2-result")!.textContent = part2Result;

function isTree(row: number, column: number) {
  return grid[row][column] === "#";
}
