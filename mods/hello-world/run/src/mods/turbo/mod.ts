import { generate } from "@/libs/effort/mod.ts";
import { parse } from "@/libs/parse/mod.ts";
import { Wallet } from "@/libs/wallet/mod.ts";
import { base58 } from "@hazae41/base58";
import { RpcResponse } from "@hazae41/jsonrpc";
import { Packed } from "@hazae41/webpack";
import { readFileSync } from "node:fs";

const [$server, ...params] = process.argv.slice(2)

if (!$server)
  throw new Error()

const server = new URL($server)

export interface Proof {
  readonly module: string,
  readonly method: string,
  readonly params: unknown[]

  readonly result: unknown,
  readonly sparks: bigint

  readonly reads: [string, Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>][]
  readonly writes: [string, Uint8Array<ArrayBuffer>, Uint8Array<ArrayBuffer>][]

  readonly logs: string[]
}

export async function whoami(server: URL) {
  const subrequest = { method: "bob_uuid" }

  const headers = { "Content-Type": "application/json" }
  const body = JSON.stringify(subrequest)

  const request = new Request(server, { method: "POST", headers, body })
  const response = await fetch(request)

  if (!response.ok)
    throw new Error("Failed to fetch", { cause: response })

  const subresponse = RpcResponse.from<string>(await response.json())

  return subresponse.getOrThrow()
}

export async function create(server: URL, file: string, params: Array<unknown>) {
  const codeAsRaw = readFileSync(file)
  const codeAsHex = codeAsRaw.toHex()

  const saltAsRaw = Packed.encode(params)
  const saltAsHex = saltAsRaw.toHex()

  const effortAsRaw = await generate(codeAsRaw.length + saltAsRaw.length)
  const effortAsHex = effortAsRaw.toHex()

  const subrequest = { method: "bob_create", params: [codeAsHex, saltAsHex, effortAsHex] }

  const headers = { "Content-Type": "application/json" }
  const body = JSON.stringify(subrequest)

  const request = new Request(server, { method: "POST", headers, body })
  const response = await fetch(request)

  if (!response.ok)
    throw new Error("Failed to fetch", { cause: response })

  const subresponse = RpcResponse.from<string>(await response.json())

  return subresponse.getOrThrow()
}

export async function execute<T>(server: URL, module: string, method: string, params: Array<unknown>) {
  for (let target = 1n; true; target *= 2n) {
    const paramsAsRaw = Packed.encode(params)
    const effortAsRaw = await generate(target)

    const paramsAsHex = paramsAsRaw.toHex()
    const effortAsHex = effortAsRaw.toHex()

    const subrequest = { method: "bob_execute", params: [module, method, paramsAsHex, effortAsHex] }

    const headers = { "Content-Type": "application/json" }
    const body = JSON.stringify(subrequest)

    const request = new Request(server, { method: "POST", headers, body })
    const response = await fetch(request)

    if (!response.ok)
      throw new Error("Failed to fetch", { cause: response })

    const subresponse = RpcResponse.from<string>(await response.json())

    if (!subresponse.isOk() && subresponse.getErr().code === -32002)
      continue

    const resultAsHex = subresponse.getOrThrow()
    const resultAsRaw = Uint8Array.fromHex(resultAsHex)

    const { logs, result } = Packed.decode(resultAsRaw) as Proof

    for (const log of logs)
      console.log(log)

    return result as T
  }
}

export async function use(server: URL, module: string) {
  while (true) {
    try {
      const input = prompt(`${module.slice(0, 8)}@${server.origin}:~#`)

      if (input == null)
        break

      const [command, ...args] = input.trim().split(" ")

      if (command === "exit")
        break

      if (["c", "call"].includes(command)) {
        const [method, ...params] = args

        const result = await execute(server, module, method, parse(params))

        console.log(result)

        continue
      }

      if (["s", "sign"].includes(command)) {
        const [method, ...params] = args

        const uuid = await whoami(server)

        const ed25519 = "df4ef0e0ca821f14489e28a14e6b0cf137afce9e1b078e4d02ed1e9029f5ff41"

        const namespaces = wallet.stl.namespaces as any

        const pubkeyAsB58 = namespaces.solana.accounts[0].split(":").at(-1)
        const pubkeyAsRaw = base58.decode(pubkeyAsB58) as Uint8Array<ArrayBuffer>

        const nonce = await execute<bigint>(server, ed25519, "nonce", [pubkeyAsRaw])

        const messageAsRaw = Packed.encode([uuid, module, method, parse(params), nonce])
        const messageAsB58 = base58.encode(messageAsRaw)

        const request = { method: "solana_signMessage", params: { pubkey: pubkeyAsB58, message: messageAsB58 } }

        const response = await wallet.wcs.request<{ signature: string }>({ chainId: "solana:5eykt4UsFv8P8NJdTREpY1vzqKqZKvdp", request })

        const signatureAsB58 = response.signature
        const signatureAsRaw = base58.decode(signatureAsB58) as Uint8Array<ArrayBuffer>

        const result = await execute(server, ed25519, "call", [module, method, parse(params), pubkeyAsRaw, signatureAsRaw])

        console.log(result)

        continue
      }

      console.log("- Call method: call <method> <...params>")
      console.log("- Call method with Ed25519 session: sign <method> <...params>")

      continue
    } catch (e: unknown) {
      console.error(e)
    }
  }
}

let wallet: Wallet

while (true) {
  try {
    const input = prompt(`${server.origin}:~#`)

    if (input == null)
      break

    const [command, ...args] = input.trim().split(" ")

    if (command === "exit")
      break

    if (["c", "connect"].includes(command)) {
      const _ = args

      wallet = await Wallet.propose()

      continue
    }

    if (["d", "deploy"].includes(command)) {
      const [file, ...params] = args

      const module = await create(server, file, parse(params))

      console.log(module)

      continue
    }

    if (["du", "deploy-and-use"].includes(command)) {
      const [file, ...params] = args

      const module = await create(server, file, parse(params))

      await use(server, module)

      continue
    }

    if (["u", "use"].includes(command)) {
      const [module] = args

      await use(server, module)

      continue
    }

    console.log("- Connect wallet: c/connect")
    console.log("- Deploy module: d/deploy <file> <...params>")
    console.log("- Use module: u/use <module>")
    console.log("- Deploy and use module: du/deploy-and-use <file> <...params>")

    continue
  } catch (e: unknown) {
    console.error(e)
  }
} 