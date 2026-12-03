import { instructions, nextPosition, numWaypoints } from "./day2-shared.mts";

const instructionOccurances = new Array<number>(numWaypoints).fill(0);

for (const instruction of instructions) {
  ++instructionOccurances[instruction];
}

// Always start with instruction 0 since that matches the starting position,
// then we work our way backwards for the biggest jumps
const instructionOrder = [...instructionOccurances.keys()].reverse();
instructionOrder.pop();
instructionOrder.unshift(0);

let position = 0;
for (const instruction of instructionOrder) {
  const count = instructionOccurances[instruction];
  if (count) {
    position = nextPosition(position, instruction);
    position += numWaypoints * (count - 1);
  }
}

console.log(`Answer: ${position}`);
