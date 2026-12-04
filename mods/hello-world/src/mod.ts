import { blobs, console, sha256, texts } from "@hazae41/stdbob"

function nil(): externref {
  return null
}

export function main(): void {
  console.log(blobs.toBase16(sha256.digest(texts.toUtf8(texts.fromString("hello world")))))
}