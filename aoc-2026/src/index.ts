import { day3 } from "./day-3"

void day3()
  .then((res) => {
    return { status: "success", res }
  })
  .catch((err: unknown) => {
    return { status: "fail", err }
  })
  .then(console.log)
