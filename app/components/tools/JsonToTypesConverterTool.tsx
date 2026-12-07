"use client"

import { useMemo, useState } from "react"
import { AlertCircle, Check, Copy } from "lucide-react"

const SAMPLE_JSON = `{
  "userId": "usr_9821",
  "fullName": "Praful Gupta",
  "isVerified": true,
  "creditScore": 785,
  "loanOffer": {
    "amount": 350000,
    "interestRate": 13.5,
    "tenureMonths": 24
  },
  "tags": ["fintech", "android", "react-native"]
}`

function toPascalCase(str: string): string {
  const cleaned = str.replace(/[^a-zA-Z0-9]+/g, " ").trim()
  if (!cleaned) return "Item"
  return cleaned
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("")
}

function inferTypeScript(value: unknown, name: string, out: string[]): string {
  if (value === null) return "null"
  if (Array.isArray(value)) {
    if (value.length === 0) return "unknown[]"
    const elemType = inferTypeScript(value[0], `${name}Item`, out)
    return `${elemType}[]`
  }
  if (typeof value === "object") {
    const ifaceName = toPascalCase(name)
    const entries = Object.entries(value as Record<string, unknown>)
    const lines = entries.map(([k, v]) => {
      const safeKey = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(k) ? k : `"${k}"`
      return `  ${safeKey}: ${inferTypeScript(v, k, out)};`
    })
    out.push(`export interface ${ifaceName} {\n${lines.join("\n")}\n}`)
    return ifaceName
  }
  return typeof value
}

function inferKotlin(value: unknown, name: string, out: string[]): string {
  if (value === null) return "Any?"
  if (Array.isArray(value)) {
    if (value.length === 0) return "List<Any>"
    return `List<${inferKotlin(value[0], `${name}Item`, out)}>`
  }
  if (typeof value === "object") {
    const clsName = toPascalCase(name)
    const entries = Object.entries(value as Record<string, unknown>)
    const fields = entries.map(([k, v]) => {
      const ktType = inferKotlin(v, k, out)
      return `    @SerializedName("${k}")\n    val ${k.replace(/[^a-zA-Z0-9_]/g, "_")}: ${ktType}`
    })
    out.push(`data class ${clsName}(\n${fields.join(",\n")}\n)`)
    return clsName
  }
  if (typeof value === "boolean") return "Boolean"
  if (typeof value === "number") return Number.isInteger(value) ? "Int" : "Double"
  return "String"
}

function inferZod(value: unknown): string {
  if (value === null) return "z.null()"
  if (Array.isArray(value)) {
    if (value.length === 0) return "z.array(z.unknown())"
    return `z.array(${inferZod(value[0])})`
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>)
    const lines = entries.map(([k, v]) => `  ${k}: ${inferZod(v)},`)
    return `z.object({\n${lines.join("\n")}\n})`
  }
  if (typeof value === "boolean") return "z.boolean()"
  if (typeof value === "number") return "z.number()"
  return "z.string()"
}

export default function JsonToTypesConverterTool() {
  const [jsonText, setJsonText] = useState(SAMPLE_JSON)
  const [rootName, setRootName] = useState("ApiResponse")
  const [target, setTarget] = useState<"typescript" | "kotlin" | "zod">("typescript")
  const [copied, setCopied] = useState(false)

  const output = useMemo(() => {
    try {
      const parsed = JSON.parse(jsonText) as unknown
      if (target === "typescript") {
        const blocks: string[] = []
        const topType = inferTypeScript(parsed, rootName || "ApiResponse", blocks)
        if (!blocks.length) return { ok: true, code: `export type ${toPascalCase(rootName)} = ${topType};` }
        return { ok: true, code: blocks.reverse().join("\n\n") }
      }
      if (target === "kotlin") {
        const blocks: string[] = []
        const topType = inferKotlin(parsed, rootName || "ApiResponse", blocks)
        const header = "import com.google.gson.annotations.SerializedName\n\n"
        if (!blocks.length) return { ok: true, code: `${header}// Root Type: ${topType}` }
        return { ok: true, code: header + blocks.reverse().join("\n\n") }
      }
      const schemaName = `${toPascalCase(rootName || "ApiResponse")}Schema`
      return {
        ok: true,
        code: `import { z } from "zod";\n\nexport const ${schemaName} = ${inferZod(parsed)};\n\nexport type ${toPascalCase(rootName)} = z.infer<typeof ${schemaName}>;`,
      }
    } catch (err) {
      return {
        ok: false,
        code: err instanceof Error ? err.message : "Invalid JSON input.",
      }
    }
  }, [jsonText, rootName, target])

  const handleCopy = async () => {
    if (!output.ok) return
    await navigator.clipboard.writeText(output.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "typescript", label: "TypeScript Interfaces" },
              { id: "kotlin", label: "Android Kotlin Data Class" },
              { id: "zod", label: "Zod Schema" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTarget(item.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                target === item.id
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={rootName}
            onChange={(e) => setRootName(e.target.value)}
            placeholder="Root Type Name"
            className="w-36 px-3 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
          />
          <button
            type="button"
            onClick={() => setJsonText(SAMPLE_JSON)}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Sample
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Paste API JSON Payload
          </label>
          <textarea
            value={jsonText}
            onChange={(e) => setJsonText(e.target.value)}
            rows={13}
            spellCheck={false}
            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Generated {target === "kotlin" ? "Kotlin" : target === "zod" ? "Zod" : "TypeScript"}
            </label>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!output.ok}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline disabled:opacity-40"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? "Copied!" : "Copy Code"}</span>
            </button>
          </div>

          {output.ok ? (
            <pre className="p-4 rounded-2xl bg-slate-950 text-emerald-300 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800 min-h-[280px] max-h-[340px]">
              {output.code}
            </pre>
          ) : (
            <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertCircle size={16} />
              <span>{output.code}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
