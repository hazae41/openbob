import { bigintref, bigints, packs, storage, texts } from "@hazae41/stdbob"

export namespace storages {

  export namespace left {

    export function get(): bigintref {
      const found = storage.get(texts.fromString("left"))

      if (!found)
        return bigints.zero()

      return packs.get<bigintref>(found, 0)
    }

    export function set(value: bigintref): void {
      storage.set(texts.fromString("left"), value)
    }

  }

  export namespace right {

    export function get(): bigintref {
      const found = storage.get(texts.fromString("right"))

      if (!found)
        return bigints.zero()

      return packs.get<bigintref>(found, 0)
    }

    export function set(value: bigintref): void {
      storage.set(texts.fromString("right"), value)
    }

  }

}