export class Cursor {
  readonly octets: Uint8Array
  readonly reader: DataView

  offset: i32

  constructor(octets: Uint8Array) {
    this.octets = octets
    this.reader = new DataView(octets.buffer, octets.byteOffset, octets.byteLength)
    this.offset = 0
  }

  get(length: i32): Uint8Array {
    return this.octets.slice(this.offset, this.offset + length)
  }

  getUint8(): i32 {
    return this.reader.getUint8(this.offset)
  }

  getUint16(): i32 {
    return this.reader.getUint16(this.offset)
  }

  getUint32(): i64 {
    return this.reader.getUint32(this.offset)
  }

  read(length: i32): Uint8Array {
    const slice = this.get(length)

    this.offset += length

    return slice
  }

  readUint8(): i32 {
    const value = this.getUint8()

    this.offset += 1

    return value
  }

  readUint16(): i32 {
    const value = this.getUint16()

    this.offset += 2

    return value
  }

  readUint32(): i64 {
    const value = this.getUint32()

    this.offset += 4

    return value
  }

  set(octets: Uint8Array): void {
    this.octets.set(octets, this.offset)
  }

  setUint8(value: i32): void {
    this.reader.setUint8(this.offset, <u8>value)
  }

  setUint16(value: i32): void {
    this.reader.setUint16(this.offset, <u16>value)
  }

  setUint32(value: i64): void {
    this.reader.setUint32(this.offset, <u32>value)
  }

  write(octets: Uint8Array): void {
    this.set(octets)

    this.offset += octets.length

    return
  }

  writeUint8(value: i32): void {
    this.setUint8(<u8>value)

    this.offset += 1

    return
  }

  writeUint16(value: i32): void {
    this.setUint16(<u16>value)

    this.offset += 2

    return
  }

  writeUint32(value: i64): void {
    this.setUint32(<u32>value)

    this.offset += 4

    return
  }

}