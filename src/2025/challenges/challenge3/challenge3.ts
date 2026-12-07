import { loadData, banks } from "./data/loaddata.js";
import { maxJoltage } from "./joltage.js";

const dataLocation: string = "../challenges/challenge3/data/data.txt";
const sampledataLocation: string = "../challenges/challenge3/data/sampledata.txt";

await loadData(dataLocation);
console.log(banks);

// Part 1
const totals: number[] = banks.map(maxJoltage);
const maxOutput: number = totals.reduce((sum, number) => sum + number);

console.log(`Part 1 - Total output joltage: ${maxOutput}`);
document.getElementById("part1-result")!.textContent = maxOutput.toString();
