import { range } from "es-toolkit"
import { getInput } from "../helpers"
import { add } from "es-toolkit/compat"
/**
 * # - tree
 * . - ground
 *
 * Part 1: "How many squares inside the total grid?"
 */

export async function day3() {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion
  const grid = (await getInput(import.meta.dir, { as: "grid" })) as string[][]
  return {
    part1: solver(grid, { includeRotation: false }),
    part2: solver(grid, { includeRotation: true }),
  }
}

function solver(grid: string[][], { includeRotation }: { includeRotation: boolean }) {
  const totalSquares = grid
    .flatMap((line, lineIdx) =>
      line.flatMap((_, columnIdx) => checkForSquares(lineIdx, columnIdx, grid, includeRotation)),
    )
    .reduce(add, 0)
  return totalSquares
}

function checkForSquares(
  rowIdx: number,
  columnIdx: number,
  grid: string[][],
  includeRotation: boolean,
) {
  return range(1, Math.min(grid.length - rowIdx, (grid[0]?.length ?? 0) - columnIdx)).flatMap(
    (offset) => {
      return range(includeRotation ? offset : 1).flatMap((rotationOffset) => {
        const upperLeft = grid[rowIdx]?.[columnIdx + rotationOffset]
        const upperRight = grid[rowIdx + rotationOffset]?.[columnIdx + offset]
        const lowerLeft = grid[rowIdx + offset - rotationOffset]?.[columnIdx]
        const lowerRight = grid[rowIdx + offset]?.[columnIdx + offset - rotationOffset]
        if (upperLeft === "#" && upperRight === "#" && lowerLeft === "#" && lowerRight === "#")
          return [1]
        // console.log({ rowIdx, columnIdx, offset, rotationOffset })
        return []
      })
    },
  )
}
