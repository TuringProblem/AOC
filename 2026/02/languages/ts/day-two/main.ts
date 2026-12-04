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

const getPosition = (up: string, input: string): number => {
  for (let i = 0; i < up.length; ++i) {
    if (input === up[i] && up[0] !== input) {
      console.log(`We are here and here is the index: ${i}\nThis is the value: ${up[i]}`);
      return i + 1;
    }
  }
  return 0;
}

let counter = 0;
// p = program input, i = user input ('roygbv')
const subRoutine = (p : string, i : string) : number => {
  const [x, ...xs] = i;
  const position = getPosition(p, x);
  const newP = p.slice(position);
  const newI = [...xs].join("");
  if (x === undefined || newI === undefined) return counter;
  counter += position;
  

  console.log(x, xs);
  console.log(`${xs}\n${[...xs].join("")}`);
  console.log(`updated: ${newP}\n`);
  return subRoutine(newP, newI);
}

const main = (programInput : string, userInput : string): number => {
  return subRoutine(programInput, userInput);
}

const programInput: string = (await getText(Deno.args[0])).join("");

console.log(programInput)
// let's get this going
const inputs = ["roygbv", "vbgyor", "vvvvvv"]
inputs.map(x => console.log(main(programInput, x)));


