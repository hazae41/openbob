import { bigintref, blobref } from "@hazae41/stdbob";
export declare namespace storages {
    namespace nonces {
        function get(address: blobref): bigintref;
        function set(address: blobref, value: bigintref): void;
    }
    namespace balances {
        function get(address: blobref): bigintref;
        function set(address: blobref, value: bigintref): void;
    }
}
