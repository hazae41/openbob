import { bigintref, bigints, blobref, storage, texts, tuples, wraps } from "@hazae41/stdbob"

export namespace storages {

  export namespace nonces {

    export function get(address: blobref): bigintref {
      const found = storage.get(tuples.create2(texts.fromString("nonce"), address))

      if (!found)
        return bigints.zero()

      return wraps.unwrap<bigintref>(found)
    }

    export function set(address: blobref, value: bigintref): void {
      storage.set(tuples.create2(texts.fromString("nonce"), address), value)
    }

  }

  export namespace balances {

    export function get(address: blobref): bigintref {
      const found = storage.get(tuples.create2(texts.fromString("balance"), address))

      if (!found)
        return bigints.zero()

      return wraps.unwrap<bigintref>(found)
    }

    export function set(address: blobref, value: bigintref): void {
      storage.set(tuples.create2(texts.fromString("balance"), address), value)
    }

  }

}