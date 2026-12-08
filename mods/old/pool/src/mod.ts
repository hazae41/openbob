import { bigintref } from "@hazae41/stdbob"
import { storages } from "./libs/storages/mod"

export function x(): bigintref {
  return storages.left.get()
}

export function y(): bigintref {
  return storages.right.get()
}

// export function deposit(session: packref, x: bigintref, y: bigintref): void {
//   const caller = addresses.verify(session)
// }