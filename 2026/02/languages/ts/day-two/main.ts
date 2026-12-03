/**
*  Author: @Override
*  Since: 20261202 : @12:11
*
* === Problem === 
*
* The Elves are trying to figure out how far the robot's current program will take it.
* The waypoints appear in a repeating pattern of six colors: red (r), orange (o), yellow (y), green (g), blue (b), and violet (v). 
* The robot starts at a red waypoint. So, the first few waypoints look like this:
*
* The robot has a program (your puzzle input) which tells it which color of waypoint to go to next.
*
**/

import {type SizeOfTextFile, path} from "../../../../helpers/get-path.ts";



/**
* The robot has a program (your puzzle input) which tells it which color of waypoint to go to next.
*
*
* roygbvroygbvroygbvroygbvroygbvroygbvroygbvroygbv
* input will look like "roygbv" -> length = 11
* START @ r -> "r" = next input -> 6 paces to next r
**/

const getText = async (s : SizeOfTextFile): Promise<string[]> => {
  const text: string = await Deno.readTextFile(path(s));

  return text.split("\n");
}

const main = (programInput : string, userInput : string): number=> {
/**
* let's think about the possible cases:
*
* (1): they are the same values, but programInput[0] => we are in the same spot
*
**/

  const [first, ...rest] = userInput;
  const [programFirst, ...programRest] = programInput;
  console.log(programInput);
  console.log(`programFirst: ${programFirst}\nfirst: ${first}`);

  rest.map(x => {
    if (x === programFirst) console.log("HERE");
  });

  return 0;
}
const value = "../../../inputs/lg_input.txt"

const programInput: Promise<string[]> = (await getText(Deno.args[0])).join("");

console.log(programInput)
// let's get this going
console.log(main(programInput, "roygbv"));

