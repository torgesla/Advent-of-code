import { join } from "node:path"

import { map, pipe } from "es-toolkit/fp"
import { trim } from "es-toolkit"

export function toLines(input: string) {
  return pipe(
    input.trim().split("\n"),
    map((line) => line.trim()),
  )
}
interface InputOpts<As extends "lines" | "chars" | "file" | "grid"> {
  as: As
}

export async function getInput<TAs extends "lines" | "chars" | "file" | "grid">(
  callerDir: string,
  { as }: InputOpts<TAs>,
)
// : Promise<
//   TAs extends "lines"
//     ? string[]
//     : TAs extends "chars"
//       ? string[]
//       : TAs extends "file"
//         ? string
//         : TAs extends "grid"
//           ? string[][]
//           : never
// >
{
  const fullPath = join(callerDir, "./input.txt")
  const file = Bun.file(fullPath)
  const text = await file.text().then(trim)

  switch (as) {
    case "file":
      return text
    case "grid":
      return toLines(text).map((line) => line.split(""))
    case "lines":
      return toLines(text)
    case "chars":
      return text.split("")
    default:
      throw new Error(`Unexpected value for as=[${as as string}]`)
  }
}

export async function fetchInput(day: number) {
  const result = await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
    // headers: {
    // "user-agent": process.env.USER_AGENT,
    // cookie: `session=${process.env.SESSION}` ?? "",
    // },
  })
  console.log(result)
  const asJson = await result.json()
  console.log(asJson)
}

export async function readRelativeFile(callerDir: string, relativePath: string) {
  const fullPath = join(callerDir, relativePath)
  return await Bun.file(fullPath).text()
}
