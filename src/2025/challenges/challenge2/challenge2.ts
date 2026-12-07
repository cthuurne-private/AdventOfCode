import { ranges, loadData } from "./data/loaddata.js";
import { ProductDatabase } from "./productDatabase.js";

const dataLocation: string = "../challenges/challenge2/data/data.txt";
const sampledataLocation: string = "../challenges/challenge2/data/sampledata.txt";

await loadData(dataLocation);
console.log(ranges);

// Part 1
const db = new ProductDatabase(ranges);
const result = db.sumOfInvalidIdsPart1();

console.log(`Part 1 - sum of invalid IDs: ${result}`);
document.getElementById("part1-result")!.textContent = result.toString();

// Part 2
const resultPart2 = db.sumOfInvalidIdsPart2();
console.log(`Part 2 - sum of invalid IDs: ${resultPart2}`);
document.getElementById("part2-result")!.textContent = resultPart2.toString();
