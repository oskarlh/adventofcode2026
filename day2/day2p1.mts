import { instructions, nextPosition } from "./day2-shared.mts";

const position = instructions.reduce(nextPosition, 0);

console.log(`Answer: ${position}`);
