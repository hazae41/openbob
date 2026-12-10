import "../node_modules/@hazae41/stdbob/src/mod";
import { bigintref, blobref, textref } from "@hazae41/stdbob";
export declare function chainId(): bigintref;
export declare function getTransactionCount(address: blobref): bigintref;
export declare function getBalance(address: blobref): bigintref;
export declare function sendRawTransaction(encoded: blobref): textref;
export declare function mint(address: blobref, amount: bigintref): void;
