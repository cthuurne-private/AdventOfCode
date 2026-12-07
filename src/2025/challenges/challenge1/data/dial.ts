import type { Rotation } from "../rotation.js";

export class Dial {
  private position: number;
  private endZeroCounter = 0;
  private clickZeroCounter = 0;

  constructor(start = 50) {
    this.position = start;
  }

  rotate({ direction, distance }: Rotation): void {
    const delta = direction === "R" ? distance : -distance;

    this.position = (((this.position + delta) % 100) + 100) % 100;
    if (this.position === 0) {
      this.endZeroCounter++;
    }
  }

  rotatePartTwo({ direction, distance }: Rotation): void {
    // Get rotations over 100
    let amountOfRotations: number = Math.floor(Math.abs(distance / 100));
    this.clickZeroCounter += amountOfRotations;

    // Get the remainder
    const delta = direction === "R" ? distance : -distance;
    let turnAmountRemainder: number = delta % 100;
    if (turnAmountRemainder > 0 && this.position + turnAmountRemainder > 100 && this.position !== 0) {
      this.clickZeroCounter++;
    }

    if (turnAmountRemainder < 0 && this.position + turnAmountRemainder < 0 && this.position !== 0) {
      this.clickZeroCounter++;
    }

    this.position = (((this.position + delta) % 100) + 100) % 100;
    if (this.position === 0) {
      this.clickZeroCounter++;
    }
  }

  resetPosition(start = 50) {
    this.position = start;
  }

  get part1(): number {
    return this.endZeroCounter;
  }

  get part2(): number {
    return this.clickZeroCounter;
  }
}
