# Ed25519

Use accounts with Ed25519 signatures and incrementing nonce

```tsx
713915c6280a3d9bd6c580febfff0736eb1d86e380184288f6158eea18032090
```

## Development

Compile the module

```bash
npm run prepack
```

Deploy it with [Turbo](https://github.com/hazae41/turbo)

```bash
du ./out/mod.wasm
```

## Experimental

This module is made for experimental reasons and is not viable at all

### Address injection

Address space of Ethereum is smaller (20 bytes) than address space of Bobine (32 bytes), so an Ethereum sender can't send tokens to a Bobine receiver, as there is no way to encode a Bobine address into EIP155 transactions

### Address collision

Even if address formats were the same (both having 20 bytes addresses), if an Ethereum sender tries to send tokens to some address, there is no way for the Ethereum module to know if that address is an internal Ethereum address (derived from some public key) or an external Bobine address (derived from some module's own address)

### Address confusion

Even if we were to setup some kind of formating gimmick or mapping bridge and be 100% sure that some address is an Ethereum address or Bobine address, that would be an UX nightmare because you would have a Bobine address for Bobine apps (e.g. trading app) and an Ethereum address for Ethereum apps (e.g. wallets), with the same format