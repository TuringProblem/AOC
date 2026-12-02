/**
*  Author: @Override
*  Since: 20261202 : @12:11
**/

type Size = "sm" | "lg"

type ArgFun = (arg: Size) => string
const getArg: ArgFun = (arg) => {
  switch (arg) {
    case "sm": return "../../inputs/sm_input.txt";
    case "lg": return "../../inputs/lg_input.txt";
    default: return "you did not write 'sm' or 'lg'..."
  }
}

console.log(getArg(Deno.args[0]));
