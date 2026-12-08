import { bigintref, bigints, blobref, storage, texts, tuples, wraps } from "@hazae41/stdbob"

export namespace storages {

  export namespace nonces {

    export function get(identity: blobref): bigintref {
      const found = storage.get(tuples.create2(texts.fromString("nonce"), identity))

      if (!found)
        return bigints.zero()

      return wraps.unwrap<bigintref>(found)
    }

    export function set(identity: blobref, value: bigintref): void {
      storage.set(tuples.create2(texts.fromString("nonce"), identity), value)
    }

  }

}