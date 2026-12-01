/**
type ReadFile = (x : string) => Promise<string>;
const readFileText: ReadFile= async (x) => {
}
enum TextTypes {
  SMALL = "./../inputs/small_input.txt",
  LARGE = "./../inputs/big_input.txt"
}

**/

type SizeOfTextFile = "small" | "large"

const path = (size: SizeOfTextFile): string => {
  return size === "small" ? "./../inputs/small_input.txt"
    : "./../inputs/big_input.txt" 
}

const getText = async (s : SizeOfTextFile): Promise<string[]> => {
  const text : string = await Deno.readTextFile(path(s));

  return text.split("\n");
}

const countFreq = (xs: number[]): Map<number, number> => {
  let map = new Map<number, number>();

  for (const n of xs) {
    if (n === 0) break;

    map.set(n, (map.get(n) ?? 0) + 1);
  }

  return map;
}

const getKeyByValue = (map: Map<number, number>, value: number) => {
  for (const [k, v] of map.entries()) {
    if (v === value) return k;
  }

  return undefined
}

const arrayNum = ( await getText("small") ).map(Number);

const myMap = countFreq(arrayNum);
console.log(myMap);

// this might not work :/
const ex = [...new Set<Number>(myMap.values())];

console.log(ex.sort((a, b) => b - a));

const [first, second, third] = ex.sort((a: any, b: any) => b - a);
const finalValues: number[] = [getKeyByValue(myMap, first), getKeyByValue(myMap, second), getKeyByValue(myMap, third)];
console.log(`first: ${first}\nsecond: ${second}\nthird: ${third}`);
console.log(finalValues);

// mhhhh...




/**
* IDEAS:
* got the full map now - need to reduce to top 3 
* (DON'T CARE ABOUT DUPLICATES) - i.e., a SET
*
*
* something = [Set<number>()];
**/





/**
export function handler(req: Request): Response {
  const url = new URL(req.url);

  if (url.pathname === "/api") {
    return Response.json({
      message: "hello",
      time: new Date().toISOString(),
    });
  }

  return new Response(`<h1>${text}</h1>`, {
    headers: { "content-type": "text/html" },
  });
}

if (import.meta.main) {
  Deno.serve(handler);
}
*/
