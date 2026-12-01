/**
 * Author: @Override
*  Since: 20261201 : @16:30
 **/
type SizeOfTextFile = "sm" | "mid" | "lg"

const path = (size: SizeOfTextFile): string => {
  switch (size) {
    case "sm": return "../inputs/small_input.txt"
    case "mid": return "../inputs/medium_input.txt"
    case "lg": return "../inputs/big_input.txt"
  }
}

const getText = async (s : SizeOfTextFile): Promise<string[]> => {
  const text : string = await Deno.readTextFile(path(s));

  return text.split("\n");
}

const countFreq = (xs: number[]): Map<number, number> => {
  let map = new Map<number, number>();

  for (const n of xs) {
    if (n === 0) break;
    console.log(`${n}`)
    map.set(n, (map.get(n) ?? 0) + 1);
    console.log(map)
  }

  return map;
}

const getKeyByValue = (map: Map<number, number>, value: number) => {
  for (const [k, v] of map.entries()) {
    if (v === value) {
      console.log(`We have the key: ${k}\n`);
      return k
    } 
  }

  return undefined
}

const arrayNum: number[] = (await getText("mid")).map(Number);
const myMap: Map<number, number> = countFreq(arrayNum);
const ex: number[] = [...new Set<Number>(myMap.values())];
const [first, second, third] = ex.sort((a: any, b: any) => b - a);
const finalValues: number[] = [getKeyByValue(myMap, first), getKeyByValue(myMap, second), getKeyByValue(myMap, third)];

//console.log(myMap);
//console.log(myMap.get(ex));
console.log(ex.sort((a, b) => b - a));
console.log(`first: ${first}\nsecond: ${second}\nthird: ${third}`);
console.log(finalValues)
console.log(finalValues.reduce((acc, v) => acc * v), 0);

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
