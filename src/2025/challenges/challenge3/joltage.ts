export function maxJoltage(bank: string): number {
  console.log(bank);
  const numbers: number[] = [...bank].map(Number);

  let bestOnes = numbers[numbers.length - 1]; // Start with the right number
  let largestJoltage = 0;

  for (let i = numbers.length - 2; i >= 0; i--) {
    largestJoltage = Math.max(largestJoltage, 10 * numbers[i] + bestOnes);
    bestOnes = Math.max(bestOnes, numbers[i]);

    //console.log(`Index: ${i}; Current bestOne: ${bestOnes}.`);
    //console.log(largestJoltage);
  }

  return largestJoltage;
}
