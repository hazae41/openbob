import "../node_modules/@hazae41/stdbob/src/mod";
import { bigintref, blobref, textref, tupleref, wrapref } from "@hazae41/stdbob";
export declare function verify(session: externref): bool;
export declare function nonce(pubkey: blobref): bigintref;
export declare function call(module: textref, method: textref, params: tupleref, pubkey: blobref, signature: blobref): wrapref;
