import { blobs, textref, texts } from "@hazae41/stdbob"

export function main(): textref {
  return blobs.encode(texts.fromString("hello world"))
}