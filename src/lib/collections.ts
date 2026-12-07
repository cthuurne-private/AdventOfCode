/**
 * Count how often each item occurs.
 *
 * @template T - The type of the items (e.g. number or string).
 * @param items - Any iterable: an array, a Set, or a string (counts its characters).
 * @returns A Map from each distinct item to its number of occurrences.
 *
 * @example
 * countOccurrences("rybryb"); // Map { "r" => 2, "y" => 2, "b" => 2 }
 */
export function countOccurrences<T>(items: Iterable<T>): Map<T, number> {
  const map = new Map<T, number>();

  for (const num of items) {
    map.set(num, (map.get(num) ?? 0) + 1);
  }

  return map;
}
