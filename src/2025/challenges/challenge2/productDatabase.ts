import type { IdRange } from "./range.js";

export class ProductDatabase {
  constructor(private ranges: IdRange[]) {}

  sumOfInvalidIdsPart1(): number {
    const predicate = (id: number) => this.checkId(id);
    let invalidIds: number[] = this.ranges.flatMap((range) => this.invalidIds(range, predicate));

    return invalidIds.reduce((sum, id) => sum + id, 0);
  }

  sumOfInvalidIdsPart2(): number {
    const predicate = (id: number) => this.checkIdPart2(id);
    let invalidIds: number[] = this.ranges.flatMap((range) => this.invalidIds(range, predicate));

    return invalidIds.reduce((sum, id) => sum + id, 0);
  }

  // The loop is the same, only the check for invalid Id is different. Invoke the predicate.
  invalidIds(range: IdRange, isInvalid: (id: number) => boolean): number[] {
    let invalidIds: number[] = [];
    for (let id = range.start; id <= range.end; id++) {
      if (isInvalid(id)) {
        invalidIds.push(id);
      }
    }
    return invalidIds;
  }

  private checkId(id: number): boolean {
    const s = id.toString();
    if (s.length % 2 !== 0) {
      return false;
    }

    const half = s.length / 2;
    const firstHalf = s.slice(0, half);
    const secondHalf = s.slice(half);

    return firstHalf === secondHalf;
  }

  private checkIdPart2(id: number): boolean {
    const s = id.toString();
    const length = s.length;

    // Loop over every possible block length, for example: 1 and 1 => 2, 2 and 2 => 4, 3 and 3 => 6
    for (let blockLength = 1; blockLength <= length / 2; blockLength++) {
      if (length % blockLength !== 0) {
        continue;
      }
      const block = s.slice(0, blockLength);

      let repeat: boolean = block.repeat(length / blockLength) === s;
      if (repeat) {
        return true;
      }
    }
    return false;
  }
}
