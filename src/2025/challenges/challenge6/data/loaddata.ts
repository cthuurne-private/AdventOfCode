import { fetchInput, lines, numbers, toGrid } from "../../../../lib/input.js";

export type Operator = "+" | "*";

export interface Problem {
  numbers: number[];
  op: Operator;
}

export let data: Problem[] = [];

export async function loadData(fileLocation: string): Promise<void> {
  try {
    const text = await fetchInput(fileLocation);
    const linesArray = lines(text);
    data = parseProblems(linesArray);
  } catch (error) {
    console.error("Error loading data:", error);
    throw error;
  }
}

function parseProblems(rows: string[]): Problem[] {
  const grid = rows.map((line) => line.trim().split(/\s+/));
  const operators = grid.pop();

  if (operators === undefined) {
    throw new Error("Worksheet is empty");
  }

  return operators.map((op, index) => {
    if (!isOperator(op)) {
      throw new Error(`Unknown operator "${op}" in column ${index}`);
    }
    return {
      numbers: grid.map((row) => Number(row[index])),
      op,
    };
  });
}

function isOperator(value: string): value is Operator {
  return value === "+" || value === "*";
}
