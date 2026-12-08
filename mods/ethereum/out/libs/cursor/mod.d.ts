export declare class Cursor {
    readonly octets: Uint8Array;
    readonly reader: DataView;
    offset: i32;
    constructor(octets: Uint8Array);
    get(length: i32): Uint8Array;
    read(length: i32): Uint8Array;
    getUint8(): i32;
    getUint16(): i32;
    getUint32(): i32;
    readUint8(): i32;
    readUint16(): i32;
    readUint32(): i64;
}
