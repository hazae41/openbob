export class Cursor {
  readonly octets: Uint8Array
  readonly reader: DataView

  offset: i32

  constructor(octets: Uint8Array) {
    this.octets = octets
    this.reader = new DataView(octets.buffer)
    this.offset = 0
  }

  get(length: i32): Uint8Array {
    return this.octets.slice(this.offset, this.offset + length)
  }

  read(length: i32): Uint8Array {
    const slice = this.octets.slice(this.offset, this.offset + length)

    this.offset += length

    return slice
  }

  getUint8(): i32 {
    return this.reader.getUint8(this.offset)
  }

  getUint16(): i32 {
    return this.reader.getUint16(this.offset)
  }

  getUint32(): i32 {
    return this.reader.getUint32(this.offset)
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

}