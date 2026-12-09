export declare class Cursor {
    readonly octets: Uint8Array;
    readonly reader: DataView;
    offset: i32;
    constructor(octets: Uint8Array);
    get(length: i32): Uint8Array;
    getUint8(): i32;
    getUint16(): i32;
    getUint32(): i64;
    read(length: i32): Uint8Array;
    readUint8(): i32;
    readUint16(): i32;
    readUint32(): i64;
    set(octets: Uint8Array): void;
    setUint8(value: i32): void;
    setUint16(value: i32): void;
    setUint32(value: i64): void;
    write(octets: Uint8Array): void;
    writeUint8(value: i32): void;
    writeUint16(value: i32): void;
    writeUint32(value: i64): void;
}
