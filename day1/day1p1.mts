import { deduplicateAndSortByFrequency, ids } from "./day1-shared.mts";

const top3Ids = deduplicateAndSortByFrequency(ids).values().take(3);
const multiplied = top3Ids.reduce((a, b) => a * b);

console.log(`Answer: ${multiplied}`);
