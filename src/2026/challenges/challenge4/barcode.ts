export function smallestPeriod(line: string): number {
  for (let p = 1; p <= line.length; p++) {
    if (isValidPeriod(line, p)) {
      console.log(`Smallest period: ${p}`);
      return p;
    }
  }
  return line.length;
}

export function isValidPeriod(line: string, p: number): boolean {
  for (let i = 0; i + p < line.length; i++) {
    if (line[i] !== line[i + p]) {
      console.log(`${line[i]}(index ${i}) does not equal ${line[i + p]}(index ${i + p}) for p=${p}!`);
      return false;
    }
    console.log(`${line[i]}(index ${i}) equals ${line[i + p]}(index ${i + p}) for p=${p}!`);
  }
  return true;
}
