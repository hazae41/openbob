import { bigintref, blobref } from "@hazae41/stdbob";
export declare function chainId(): bigintref;
export declare function getBalance(address: blobref): bigintref;
export declare function sendRawTransaction(encoded: blobref): blobref;
