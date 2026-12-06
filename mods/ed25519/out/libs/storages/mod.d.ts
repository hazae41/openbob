import { bigintref, blobref } from "@hazae41/stdbob";
export declare namespace storages {
    namespace nonces {
        function get(pubkey: blobref): bigintref;
        function set(pubkey: blobref, value: bigintref): void;
    }
}
