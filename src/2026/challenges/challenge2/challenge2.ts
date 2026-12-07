import { countOccurrences } from "../../../lib/collections.js";
import { chooseDataLocation } from "../../../lib/datasource.js";
import { addStep } from "../../../lib/output.js";
import { data, loadData } from "./data/loaddata.js";

const dataLocation: string = "../challenges/challenge2/data/data.txt";
const sampledataLocation: string = "../challenges/challenge2/data/sampledata.txt";

await loadData(chooseDataLocation(dataLocation, sampledataLocation));
console.log(data);

const repeatingPattern: string = "roygbv";
let totalDistance: number = 0;
let currentPosition: number = 0;

// --- Part 1 ---
for (const waypointColor of data[0]) {
  do {
    currentPosition++;
    totalDistance++;
  } while (waypointColor !== repeatingPattern[currentPosition % 6]);
}

const part1Result: string = totalDistance.toString();
document.getElementById("part1-result")!.textContent = part1Result;

// --- Part 2 ---

// Creeer een Map met de count per Waypoint kleur. Je kan kleuren per kleur (de verste eerst) verwijderen of overslaan als die niet aanwezig is.
// Volgorde is dan r v b g y o, of overslaan als een kleur niet aanwezig is.
totalDistance = 0;
const occurences: Map<string, number> = countOccurrences(data[0]);
addStep("part2-steps", "Count of Waypoint colors: [waypointcolor, count]", occurences);

let lastIndex = 0;
for (const waypointColor of "rvbgyo") {
  const count = occurences.get(waypointColor) ?? 0;
  if (count > 0) {
    const index = "rvbgyo".indexOf(waypointColor);
    totalDistance += count * 6 - (index - lastIndex);
    lastIndex = index;
  }
}

const part2Result: string = totalDistance.toString();
document.getElementById("part2-result")!.textContent = part2Result;
