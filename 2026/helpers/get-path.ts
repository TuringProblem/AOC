/**
*
*
**/
export type SizeOfTextFile = "sm" | "mid" | "lg" | string


export const getText = async (s: SizeOfTextFile): Promise<string[]> => {
  const text: string = await Deno.readTextFile(path(s));

  return text.split("\n");
}

type Path = (size: SizeOfTextFile) => string;
export const path: Path = (size) => {
  switch (size) {
    case "sm": return "../../../inputs/small_input.txt"
    case "mid": return "../../../inputs/medium_input.txt"
    case "lg": return "../../../inputs/big_input.txt"
    default: return "You did not put: 'sm' | 'md' | 'lg' for file size."
  }
}


