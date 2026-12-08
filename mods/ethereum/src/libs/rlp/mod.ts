import { Cursor } from "../cursor/mod"

export abstract class Rlp {

  static read(cursor: Cursor): Rlp {
    const first = cursor.getUint8()

    if (first < 192)
      return RlpItem.read(cursor)
    if (first < 256)
      return RlpList.read(cursor)

    throw new Error()
  }

}

export abstract class RlpItem extends Rlp {

  constructor(
    readonly value: Uint8Array
  ) {
    super()
  }

  static as(value: Rlp): RlpItem {
    if (value instanceof RlpItem)
      return value as RlpItem
    throw new Error()
  }

  static read(cursor: Cursor): RlpItem {
    const first = cursor.getUint8()

    if (first < 0x80)
      return RlpItem1.read(cursor)
    if (first < 184)
      return RlpItem55.read(cursor)
    if (first === 184)
      return RlpItemUint8.read(cursor)
    if (first === 185)
      return RlpItemUint16.read(cursor)

    throw new Error()
  }

}

export class RlpItem1 extends RlpItem {

  constructor(
    readonly value: Uint8Array
  ) {
    super(value)
  }

  static read(cursor: Cursor): RlpItem1 {
    return new RlpItem1(cursor.read(1).slice())
  }

}

export class RlpItem55 extends RlpItem {

  constructor(
    readonly value: Uint8Array
  ) {
    super(value)
  }

  static read(cursor: Cursor): RlpItem55 {
    const size = cursor.readUint8() - 0x80
    const data = cursor.read(size).slice()

    return new RlpItem55(data)
  }

}

export class RlpItemUint8 extends RlpItem {

  constructor(
    readonly value: Uint8Array
  ) {
    super(value)
  }

  static read(cursor: Cursor): RlpItemUint8 {
    cursor.offset++

    const size = cursor.readUint8()
    const data = cursor.read(size).slice()

    return new RlpItemUint8(data)
  }

}

export class RlpItemUint16 extends RlpItem {

  constructor(
    readonly value: Uint8Array
  ) {
    super(value)
  }

  static read(cursor: Cursor): RlpItemUint16 {
    cursor.offset++

    const size = cursor.readUint16()
    const data = cursor.read(size).slice()

    return new RlpItemUint16(data)
  }

}

export abstract class RlpList extends Rlp {

  constructor(
    readonly values: Rlp[],
    readonly length: i32
  ) {
    super()
  }

  static decode(bytes: Uint8Array): RlpList {
    const cursor = new Cursor(bytes)

    const result = RlpList.read(cursor)

    if (cursor.offset < bytes.length)
      throw new Error()

    return result
  }

  static read(cursor: Cursor): RlpList {
    const first = cursor.getUint8()

    if (first < 192)
      throw new Error()
    if (first < 248)
      return RlpList55.read(cursor)
    if (first === 248)
      return RlpListUint8.read(cursor)
    if (first === 249)
      return RlpListUint16.read(cursor)
    if (first < 256)
      throw new Error()

    throw new Error()
  }

}

export class RlpList55 extends RlpList {

  constructor(
    readonly values: Rlp[],
    readonly length: i32
  ) {
    super(values, length)
  }

  static read(cursor: Cursor): RlpList55 {
    const length = cursor.readUint8() - 0xc0

    const start = cursor.offset
    const value = new Array<Rlp>()

    while (cursor.offset - start < length)
      value.push(Rlp.read(cursor))

    return new RlpList55(value, length)
  }

}

export class RlpListUint8 extends RlpList {

  constructor(
    readonly values: Rlp[],
    readonly length: i32
  ) {
    super(values, length)
  }

  static read(cursor: Cursor): RlpListUint8 {
    cursor.offset++

    const length = cursor.readUint8()

    const start = cursor.offset
    const value = new Array<Rlp>()

    while (cursor.offset - start < length)
      value.push(Rlp.read(cursor))

    return new RlpListUint8(value, length)
  }

}

export class RlpListUint16 extends RlpList {

  constructor(
    readonly values: Rlp[],
    readonly length: i32
  ) {
    super(values, length)
  }

  static read(cursor: Cursor): RlpListUint16 {
    cursor.offset++

    const length = cursor.readUint16()

    const start = cursor.offset
    const value = new Array<Rlp>()

    while (cursor.offset - start < length)
      value.push(Rlp.read(cursor))

    return new RlpListUint16(value, length)
  }

}