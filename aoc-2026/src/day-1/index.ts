import { countBy, map, orderBy, pipe, take } from "es-toolkit/fp"
import { getInput } from "../helpers"

export async function day1() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const lines = (await getInput(import.meta.dir, { as: "lines" })) as string[]

  return {
    part1: productByFrequency("desc")(lines),
    part2: productByFrequency("asc")(lines),
  }
}

/** Multiplies the 3 values that occur most (`desc`) or least (`asc`) often. */
function productByFrequency(order: "asc" | "desc") {
  return (lines: string[]) =>
    pipe(
      lines,
      countBy((line) => line),
      (counts) => Object.entries(counts),
      orderBy([([, count]) => count], [order]),
      map(([value]) => Number(value)),
      take(3),
      (values) => values.reduce((acc, n) => acc * n, 1),
    )
}
