import "../node_modules/@hazae41/stdbob/src/mod"

import { bigintref, bigints, blobref, blobs, env, keccak256, secp256k1, textref, texts } from "@hazae41/stdbob"
import { RlpItem, RlpList } from "./libs/rlp/mod"
import { storages } from "./libs/storages/mod"

export function chainId(): bigintref {
  return bigints.fromBase16(texts.slice(env.uuid(), 0, 4))
}

export function getBalance(address: blobref): bigintref {
  return storages.balances.get(address)
}

export function sendRawTransaction(encoded: blobref): textref {
  const decoded = RlpList.decode(blobs.load(encoded))

  const $nonce = RlpItem.as(decoded.values[0])

  const $gasPrice = RlpItem.as(decoded.values[1])
  const $startGas = RlpItem.as(decoded.values[2])

  const $into = RlpItem.as(decoded.values[3])
  const $paid = RlpItem.as(decoded.values[4])
  const $data = RlpItem.as(decoded.values[5])

  const $v = RlpItem.as(decoded.values[6])
  const $r = RlpItem.as(decoded.values[7])
  const $s = RlpItem.as(decoded.values[8])

  const nonce = bigints.fromBlob(blobs.save($nonce.value))

  const gasPrice = bigints.fromBlob(blobs.save($gasPrice.value))
  const startGas = bigints.fromBlob(blobs.save($startGas.value))

  const into = blobs.save($into.value)
  const paid = bigints.fromBlob(blobs.save($paid.value))
  const data = blobs.save($data.value)

  const v = bigints.fromBlob(blobs.save($v.value))
  const r = blobs.save($r.value)
  const s = blobs.save($s.value)

  const c = bigints.div(bigints.sub(v, bigints.fromInt32(35)), bigints.two())
  const y = bigints.mod(bigints.sub(v, bigints.fromInt32(35)), bigints.two())

  // if (!bigints.eq(c, chainId()))
  //   throw new Error("Invalid chainId")

  const rsy = blobs.concat(blobs.concat(r, s), bigints.toBlob(y))

  const $c = RlpItem.from(blobs.load(bigints.toBlob(c)))
  const $x = RlpItem.from(new Uint8Array(0))
  const $y = RlpItem.from(new Uint8Array(0))

  const recoded = RlpList.from([$nonce, $gasPrice, $startGas, $into, $paid, $data, $c, $x, $y])
  const recover = secp256k1.recover(rsy, keccak256.digest(blobs.save(recoded.encode())))

  const address = blobs.toBase16(blobs.slice(keccak256.digest(blobs.slice(recover, 1, 65)), 12, 32))

  return address
}