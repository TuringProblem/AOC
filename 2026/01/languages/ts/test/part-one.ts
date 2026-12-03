/**
 * Author: @Override
*  Since: 20261201 : @16:30
 **/

import { type SizeOfTextFile, path } from "../../../../helpers/get-path.ts";

const getText = async (s : SizeOfTextFile): Promise<string[]> => {
  const text: string = await Deno.readTextFile(path(s));

  return text.split("\n");
}

const arrayNum: number[] = (await getText(Deno.args[0])).filter(l => l.trim() !== "").map(Number);
const myMap: Map<number, number> = arrayNum.reduce((m : Map<number, number>, num : number) => m.set(num, (m.get(num) ?? 0) + 1), new Map<number, number>()); 
const top3: number  = [...myMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([id]) => id);

// part 2
const least3: number= [...myMap.entries()].sort((a, b) => a[1] - b[1]).slice(0, 3).map(([id]) => id);

console.log(top3)
console.log(`top3 value: ${top3.reduce((acc, v) => acc * v)}`);
console.log(least3)
console.log(`least3 value: ${least3.reduce((acc, v) => acc * v)}`);


