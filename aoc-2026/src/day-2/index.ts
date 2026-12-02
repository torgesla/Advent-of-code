import { getInput } from "../helpers"
import { initial, tail, zip } from "es-toolkit"

//  distanceFrom ["6", "1", "2", "3", "4", "5"];
const sequence = ["r", "o", "y", "g", "b", "v"]

export async function day2() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const program = (await getInput(import.meta.dir, { as: "chars" })) as string[]
  return {
    part1: part1(program),
    part2: part2(program),
  }
}

function part1(arr: string[]) {
  let currentIdx = 0

  for (const char of arr) {
    currentIdx = idxOfNextOfChar(currentIdx, char)
  }
  return currentIdx
}

function part2(arr: string[]) {
  const sorted = arr.toSorted((a, b) => charValueMapper(b) - charValueMapper(a))
  const withR = ["r", ...sorted]
  return zip(initial(withR), tail(withR)).reduce(
    (acc, [fromChar, toChar]) => acc + distanceFromCharToChar(fromChar, toChar),
    0,
  )
}

function distanceFromCharToChar(fromChar: string, toChar: string): number {
  return ((sequence.indexOf(toChar) - sequence.indexOf(fromChar) + sequence.length - 1) % 6) + 1
}

function charValueMapper(char: string) {
  return char === sequence[0] ? sequence.length : sequence.indexOf(char)
}

function idxOfNextOfChar(currentIdx: number, char: string): number {
  const nextIdx = currentIdx + 1
  return getCharAtIndex(nextIdx) === char ? nextIdx : idxOfNextOfChar(nextIdx, char)
}

function getCharAtIndex(currentIdx: number) {
  const normalisedIdx = currentIdx % sequence.length
  return sequence[normalisedIdx]
}
