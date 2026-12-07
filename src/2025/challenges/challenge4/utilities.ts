export function renderGrid(grid: string[][], targetId: string): void {
  const pre = document.createElement("pre");
  pre.className = "grid";

  for (const row of grid) {
    for (const cell of row) {
      const span = document.createElement("span");
      span.textContent = cell;
      span.className = cell === "@" ? "roll" : cell === "x" ? "reachable" : "empty";
      pre.appendChild(span);
    }
    pre.appendChild(document.createTextNode("\n"));
  }

  document.getElementById(targetId)!.replaceChildren(pre);
}
