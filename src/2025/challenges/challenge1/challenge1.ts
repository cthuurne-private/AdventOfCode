import { array, loadData } from "./data/loaddata.js";
import { Dial } from "./data/dial.js";

const dataLocation: string = "../challenges/challenge1/data/data.txt";
const sampledataLocation: string = "../challenges/challenge1/data/sampledata.txt";

await loadData(dataLocation);

// Challenge 1 - Part 1:
const dial = new Dial();

array.forEach((rotation) => {
  dial.rotate(rotation);
});
console.log(dial.part1);

document.getElementById("part1-result")!.innerText = dial.part1.toString();
document.querySelector<HTMLElement>("#password")!.textContent = dial.part1.toString();

// Challenge 1 - Part 2:
dial.resetPosition();

array.forEach((rotation) => {
  dial.rotatePartTwo(rotation);
});

document.getElementById("part2-result")!.innerText = dial.part2.toString();
document.querySelector<HTMLElement>("#password")!.textContent = dial.part2.toString();
