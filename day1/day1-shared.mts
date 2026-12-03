import { readFile } from "node:fs/promises";

export function deduplicateAndSortByFrequency<T>(items: T[]): T[] {
  const counts = new Map<T, number>();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort(([, countA], [, countB]) => countB - countA)
    .map(([item]) => item);
}

export const ids: number[] = (await readFile("input.txt"))
  .toString()
  .trim()
  .split("\n")
  .map(Number);
