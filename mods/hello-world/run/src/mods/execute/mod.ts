import { generate } from "@/libs/effort/mod.ts";
import { RpcResponse } from "@hazae41/jsonrpc";
import { Packed } from "@hazae41/webpack";
import process from "node:process";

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

async function execute(server: string, module: string, method: string, params: Array<unknown>) {
  for (let target = 1n; true; target *= 2n) {
    const headers = { "Content-Type": "application/json" }

    const paramsAsRaw = Packed.encode(params)
    const effortAsRaw = await generate(target)

    const paramsAsHex = paramsAsRaw.toHex()
    const effortAsHex = effortAsRaw.toHex()

    const subrequest = { method: "bob_execute", params: [module, method, paramsAsHex, effortAsHex] }

    const response = await fetch(server, { method: "POST", headers, body: JSON.stringify(subrequest) })

    if (!response.ok)
      throw new Error("Failed to fetch", { cause: response })

    const subresponse = RpcResponse.from<string>(await response.json())

    if (!subresponse.isOk() && subresponse.getErr().code === -32002)
      continue
    if (!subresponse.isOk())
      throw subresponse.getErr()

    const resultAsHex = subresponse.get()
    const resultAsRaw = Uint8Array.fromHex(resultAsHex)

    const { logs, result } = Packed.decode(resultAsRaw) as Proof

    for (const log of logs)
      console.log(log)

    return result
  }
}

function parse(texts: string[]): Array<unknown> {
  const values = new Array<unknown>()

  for (const text of texts) {
    if (text === "null") {
      values.push(null)
      continue
    }

    if (text.startsWith("blob:")) {
      values.push(Uint8Array.fromHex(text.slice("blob:".length)))
      continue
    }

    if (text.startsWith("bigint:")) {
      values.push(BigInt(text.slice("bigint:".length)))
      continue
    }

    if (text.startsWith("number:")) {
      values.push(Number(text.slice("number:".length)))
      continue
    }

    if (text.startsWith("text:")) {
      values.push(text.slice("text:".length))
      continue
    }

    throw new Error("Unknown value type")
  }

  return values
}

const [server, module, method, ...params] = process.argv.slice(2)

if (!server)
  throw new Error()
if (!module)
  throw new Error()
if (!method)
  throw new Error()

await execute(server, module, method, parse(params)).then(console.log)