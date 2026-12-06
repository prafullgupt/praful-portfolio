"use client"

import { useState, useMemo } from "react"
import { Check, Copy, RefreshCw } from "lucide-react"

function utf8ToBase64(str: string, urlSafe: boolean): string {
  const bytes = new TextEncoder().encode(str)
  let binary = ""
  bytes.forEach((b) => {
    binary += String.fromCharCode(b)
  })
  const b64 = btoa(binary)
  return urlSafe ? b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "") : b64
}

function base64ToUtf8(b64: string): string {
  const normalized = b64.trim().replace(/-/g, "+").replace(/_/g, "/")
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=")
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

function generateUuidList(count: number, uppercase: boolean): string[] {
  return Array.from({ length: count }, () => {
    const id =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
            const r = (Math.random() * 16) | 0
            const v = c === "x" ? r : (r & 0x3) | 0x8
            return v.toString(16)
          })
    return uppercase ? id.toUpperCase() : id
  })
}

export default function Base64UrlUuidTool() {
  const [tab, setTab] = useState<"base64" | "url" | "uuid">("base64")

  // Base64 state
  const [b64Input, setB64Input] = useState("Namaste प्रफुल Gupta — CreditMitra API v2")
  const [b64Mode, setB64Mode] = useState<"encode" | "decode">("encode")
  const [urlSafe, setUrlSafe] = useState(false)

  // URL state
  const [urlInput, setUrlInput] = useState(
    "https://praful-gupta-portfolio.vercel.app/tools?category=mobile&search=react%20native%20expo"
  )
  const [urlMode, setUrlMode] = useState<"encode" | "decode">("decode")

  // UUID state
  const [uuidCount, setUuidCount] = useState(5)
  const [uuidUpper, setUuidUpper] = useState(false)
  const [uuids, setUuids] = useState<string[]>(() => generateUuidList(5, false))

  const [copied, setCopied] = useState(false)

  const b64Output = useMemo(() => {
    if (!b64Input) return ""
    try {
      return b64Mode === "encode" ? utf8ToBase64(b64Input, urlSafe) : base64ToUtf8(b64Input)
    } catch {
      return "Error: Invalid Base64 / Base64Url input."
    }
  }, [b64Input, b64Mode, urlSafe])

  const urlResult = useMemo(() => {
    let transformed = ""
    try {
      transformed =
        urlMode === "encode" ? encodeURIComponent(urlInput) : decodeURIComponent(urlInput)
    } catch {
      transformed = "Error: Malformed percent-encoded URL component."
    }

    const params: [string, string][] = []
    try {
      const parsed = new URL(urlInput.trim())
      parsed.searchParams.forEach((v, k) => params.push([k, v]))
    } catch {
      // Partial string without protocol is fine
    }

    return { transformed, params }
  }, [urlInput, urlMode])

  const handleCopy = async (text: string) => {
    if (!text) return
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-max">
        {[
          { key: "base64", label: "Base64 / Base64Url" },
          { key: "url", label: "URL & Query Parser" },
          { key: "uuid", label: "UUID v4 Generator" },
        ].map((item) => (
          <button
            key={item.key}
            type="button"
            onClick={() => setTab(item.key as typeof tab)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
              tab === item.key
                ? "bg-blue-600 text-white shadow-sm"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "base64" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setB64Mode("encode")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  b64Mode === "encode"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                Encode → Base64
              </button>
              <button
                type="button"
                onClick={() => setB64Mode("decode")}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                  b64Mode === "decode"
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                Decode → UTF-8 Text
              </button>
            </div>

            {b64Mode === "encode" && (
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={urlSafe}
                  onChange={(e) => setUrlSafe(e.target.checked)}
                  className="rounded accent-blue-600"
                />
                URL-Safe Base64Url (-_ without padding)
              </label>
            )}
          </div>

          <textarea
            rows={4}
            value={b64Input}
            onChange={(e) => setB64Input(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-white"
          />

          <div className="rounded-2xl bg-slate-900 text-emerald-300 p-4 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Output
              </span>
              <button
                type="button"
                onClick={() => handleCopy(b64Output)}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="font-mono text-xs sm:text-sm break-all">{b64Output}</p>
          </div>
        </div>
      )}

      {tab === "url" && (
        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setUrlMode("decode")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                urlMode === "decode"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              Decode URL
            </button>
            <button
              type="button"
              onClick={() => setUrlMode("encode")}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                urlMode === "encode"
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
              }`}
            >
              Encode Component
            </button>
          </div>

          <textarea
            rows={3}
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-white"
          />

          <div className="rounded-2xl bg-slate-900 text-cyan-300 p-4 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                Result
              </span>
              <button
                type="button"
                onClick={() => handleCopy(urlResult.transformed)}
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-400 hover:text-blue-300"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <p className="font-mono text-xs sm:text-sm break-all">{urlResult.transformed}</p>
          </div>

          {urlResult.params.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5">Query Key</th>
                    <th className="px-4 py-2.5">Decoded Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {urlResult.params.map(([k, v], i) => (
                    <tr key={`${k}-${i}`} className="bg-white dark:bg-slate-900">
                      <td className="px-4 py-2 font-mono font-bold text-blue-600 dark:text-blue-400">
                        {k}
                      </td>
                      <td className="px-4 py-2 font-mono">{v}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {tab === "uuid" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <select
                value={uuidCount}
                onChange={(e) => {
                  const nextCount = Number(e.target.value)
                  setUuidCount(nextCount)
                  setUuids(generateUuidList(nextCount, uuidUpper))
                }}
                aria-label="UUID count"
                className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white"
              >
                {[1, 5, 10, 20].map((n) => (
                  <option key={n} value={n}>
                    {n} UUIDs
                  </option>
                ))}
              </select>

              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={uuidUpper}
                  onChange={(e) => {
                    const nextUpper = e.target.checked
                    setUuidUpper(nextUpper)
                    setUuids((prev) =>
                      prev.map((id) => (nextUpper ? id.toUpperCase() : id.toLowerCase()))
                    )
                  }}
                  className="rounded accent-blue-600"
                />
                Uppercase
              </label>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setUuids(generateUuidList(uuidCount, uuidUpper))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
              >
                <RefreshCw size={13} /> Regenerate
              </button>
              <button
                type="button"
                onClick={() => handleCopy(uuids.join("\n"))}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? "Copied All" : "Copy All"}</span>
              </button>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-900 text-emerald-300 p-4 border border-slate-800 space-y-1.5 font-mono text-xs sm:text-sm">
            {uuids.map((id) => (
              <div key={id} className="select-all">
                {id}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
