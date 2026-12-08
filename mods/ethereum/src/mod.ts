import { bigints, blobref, blobs, tupleref, tuples } from "@hazae41/stdbob"
import { RlpItem, RlpList } from "./libs/rlp/mod"

export function sign(encoded: blobref): tupleref {
  const decoded = RlpList.decode(blobs.load(encoded))

  const $nonce = RlpItem.as(decoded.values[0])

  const $gasPrice = RlpItem.as(decoded.values[1])
  const $startGas = RlpItem.as(decoded.values[2])

  const $to = RlpItem.as(decoded.values[3])
  const $value = RlpItem.as(decoded.values[4])
  const $data = RlpItem.as(decoded.values[5])

  const $v = RlpItem.as(decoded.values[6])
  const $r = RlpItem.as(decoded.values[7])
  const $s = RlpItem.as(decoded.values[8])

  const nonce = bigints.fromBase16(blobs.toBase16(blobs.save($nonce.value)))

  const gasPrice = bigints.fromBase16(blobs.toBase16(blobs.save($gasPrice.value)))
  const startGas = bigints.fromBase16(blobs.toBase16(blobs.save($startGas.value)))

  const to = blobs.save($to.value)
  const value = bigints.fromBase16(blobs.toBase16(blobs.save($value.value)))
  const data = blobs.save($data.value)

  const v = bigints.fromBase16(blobs.toBase16(blobs.save($v.value)))
  const r = bigints.fromBase16(blobs.toBase16(blobs.save($r.value)))
  const s = bigints.fromBase16(blobs.toBase16(blobs.save($s.value)))

  return tuples.create9(nonce, gasPrice, startGas, to, value, data, v, r, s)
}