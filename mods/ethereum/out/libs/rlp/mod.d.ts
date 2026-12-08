import { Cursor } from "../cursor/mod";
export declare abstract class Rlp {
    static read(cursor: Cursor): Rlp;
}
export declare abstract class RlpItem extends Rlp {
    readonly value: Uint8Array;
    constructor(value: Uint8Array);
    static as(value: Rlp): RlpItem;
    static read(cursor: Cursor): RlpItem;
}
export declare class RlpItem1 extends RlpItem {
    readonly value: Uint8Array;
    constructor(value: Uint8Array);
    static read(cursor: Cursor): RlpItem1;
}
export declare class RlpItem55 extends RlpItem {
    readonly value: Uint8Array;
    constructor(value: Uint8Array);
    static read(cursor: Cursor): RlpItem55;
}
export declare class RlpItemUint8 extends RlpItem {
    readonly value: Uint8Array;
    constructor(value: Uint8Array);
    static read(cursor: Cursor): RlpItemUint8;
}
export declare class RlpItemUint16 extends RlpItem {
    readonly value: Uint8Array;
    constructor(value: Uint8Array);
    static read(cursor: Cursor): RlpItemUint16;
}
export declare abstract class RlpList extends Rlp {
    readonly values: Rlp[];
    readonly length: i32;
    constructor(values: Rlp[], length: i32);
    static decode(bytes: Uint8Array): RlpList;
    static read(cursor: Cursor): RlpList;
}
export declare class RlpList55 extends RlpList {
    readonly values: Rlp[];
    readonly length: i32;
    constructor(values: Rlp[], length: i32);
    static read(cursor: Cursor): RlpList55;
}
export declare class RlpListUint8 extends RlpList {
    readonly values: Rlp[];
    readonly length: i32;
    constructor(values: Rlp[], length: i32);
    static read(cursor: Cursor): RlpListUint8;
}
export declare class RlpListUint16 extends RlpList {
    readonly values: Rlp[];
    readonly length: i32;
    constructor(values: Rlp[], length: i32);
    static read(cursor: Cursor): RlpListUint16;
}
