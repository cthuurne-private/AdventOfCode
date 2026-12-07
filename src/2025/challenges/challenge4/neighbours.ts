export const DIRS: [number, number][] = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

export function findAccessibleRolls(data: string[][]): [number, number][] {
  const accessible: [number, number][] = [];

  for (let x = 0; x < data.length; x++) {
    for (let y = 0; y < data[x].length; y++) {
      if (data[x][y] === "@") {
        const adjacentCount = countNeighbors(data, x, y);
        if (adjacentCount < 4) {
          accessible.push([x, y]);
        }
      }
    }
  }

  return accessible;
}

function countNeighbors(data: string[][], x: number, y: number): number {
  let adjacentCount = 0;
  for (const [dx, dy] of DIRS) {
    const neighborx = x + dx;
    const neighbory = y + dy;
    if (neighborx >= 0 && neighborx < data.length && neighbory >= 0 && neighbory < data[x].length) {
      if (data[neighborx][neighbory] === "@") {
        adjacentCount++;
      }
    }
  }
  return adjacentCount;
}
