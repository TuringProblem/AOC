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

const INITIAL_VALUE = 0;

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
    if (input === up[i] && i > 0) {
      console.log(`We are here and here is the index: ${i}\nThis is the value: ${up[i]}`);
      return i;
    }
  }
  return 0;
}

// p = program input, i = user input ('roygbv'), pT = prevTotal, t = total
const subRoutine = (pI : string, i : string, pT: number, t: number) : number => {
  const [x, ...xs] = i;
  const position: number = getPosition(pI, x);
  const newP: string[] = pI.slice(position);
  const newI: string = [...xs].join("");
  pT = position;
  const nT: number = pT + t

  console.log(nT);

  console.log(x, xs);
  console.log(`${xs}\n${[...xs].join("")}`);
  console.log(`updated: ${newP}\n`);


 // we only care about either the xs.length === 0 (i.e., [] empty list) or x === undefined (that means we've ran x)
  if (x === undefined || newI === undefined) {console.log("FINISHED"); return nT;}
  

  return subRoutine(newP, newI, pT, nT);
}


// -- initial state doesn't matter for numbers: 0, 0 -> inital state for previous and total values.
const main = (programInput : string, userInput : string): number => {
  return subRoutine(programInput, userInput, INITIAL_VALUE, INITIAL_VALUE);
}

const programInput: string = (await getText(Deno.args[0])).join("");

console.log(programInput)
// let's get this going
const inputs = ["roygbv", "vbgyor", "vvvvvv", "obbvb"]
inputs.map(x => console.log(main(programInput, x)));


