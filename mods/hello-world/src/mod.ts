import { textref, texts } from "@hazae41/stdbob"

export function main(): textref {
  return texts.fromString("hello world")
}

export function test(session: externref): textref {
  return texts.fromString("it works!")
}