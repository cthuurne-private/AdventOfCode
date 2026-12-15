import { chooseDataLocation } from "../../../lib/datasource.js";
import { smallestPeriod } from "./barcode.js";
import { data, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge4/data/data.txt";
const sampledataLocation: string = "../challenges/challenge4/data/sampledata.txt";

await loadData(chooseDataLocation(dataLocation, sampledataLocation));
console.log(data);

// --- Part 1 ---
let total = 0;

for (let index = 0; index < data.length; index++) {
  total += smallestPeriod(data[index]);
}
console.log(total);

const part1Result: string = "TODO";
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---
// TODO: solve Part 2.
const part2Result: string = "TODO";
document.getElementById("part2-result")!.textContent = part2Result;
