import { readFile } from "node:fs/promises";

const waypoints = "roygbv";
export const numWaypoints = waypoints.length;

type Instruction = number;

type Position = number;

export function nextPosition(
  currentPosition: Position,
  instruction: Instruction,
): Position {
  let localPosition: Position = currentPosition % numWaypoints;
  let block = Math.floor(currentPosition / numWaypoints);
  if (localPosition < instruction) {
    localPosition = instruction;
  } else {
    localPosition = numWaypoints + instruction;
  }
  return block * numWaypoints + localPosition;
}

export const instructions: number[] = (await readFile("input.txt"))
  .toString()
  .trim()
  [Symbol.iterator]()
  .map((waypoint: string) => waypoints.indexOf(waypoint));
