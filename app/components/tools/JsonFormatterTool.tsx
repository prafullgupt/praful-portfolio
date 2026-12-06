"use client"

import { useState, useMemo } from "react"
import { Check, Copy, Minimize2, Sparkles, Trash2, AlertCircle, CheckCircle2 } from "lucide-react"

const SAMPLE_JSON = JSON.stringify(
  {
    app: "CreditMitra",
    platform: ["Android", "Web"],
    metrics: { rating: 4.8, crashFreeRate: 99.95 },
    features: { digitalKyc: true, instantEligibility: true },
  },
  null,
  2
)

function sortObjectKeys(value: unknown): unknown {
  if (Array.isArray(value)) {
    return value.map(sortObjectKeys)
  }
  if (value !== null && typeof value === "object") {
    return Object.keys(value as Record<string, unknown>)
      .sort((a, b) => a.localeCompare(b))
      .reduce<Record<string, unknown>>((acc, key) => {
        acc[key] = sortObjectKeys((value as Record<string, unknown>)[key])
        return acc
      }, {})
  }
  return value
}

export default function JsonFormatterTool() {
  const [input, setInput] = useState<string>(SAMPLE_JSON)
  const [indent, setIndent] = useState<2 | 4>(2)
  const [sortKeys, setSortKeys] = useState<boolean>(false)
  const [minified, setMinified] = useState<boolean>(false)
  const [copied, setCopied] = useState<boolean>(false)

  const analysis = useMemo(() => {
    const trimmed = input.trim()
    if (!trimmed) {
      return { valid: false, error: "Paste JSON payload to validate and format.", output: "", bytes: 0 }
    }
    try {
      const parsed = JSON.parse(trimmed)
      const normalized = sortKeys ? sortObjectKeys(parsed) : parsed
      const formatted = minified
        ? JSON.stringify(normalized)
        : JSON.stringify(normalized, null, indent)
      return {
        valid: true,
        error: "",
        output: formatted,
        bytes: new Blob([formatted]).size,
      }
    } catch (err) {
      return {
        valid: false,
        error: err instanceof Error ? err.message : "Invalid JSON syntax",
        output: "",
        bytes: 0,
      }
    }
  }, [input, indent, sortKeys, minified])

  const handleCopy = async () => {
    if (!analysis.output) return
    await navigator.clipboard.writeText(analysis.output)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setMinified(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              !minified
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Sparkles size={13} /> Pretty Format
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMinified(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${
              minified
                ? "bg-blue-600 text-white"
                : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
            }`}
          >
            <span className="inline-flex items-center gap-1">
              <Minimize2 size={13} /> Minify
            </span>
          </button>

          {!minified && (
            <select
              value={indent}
              onChange={(e) => setIndent(Number(e.target.value) as 2 | 4)}
              aria-label="Indentation size"
              className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
            >
              <option value={2}>2 Spaces</option>
              <option value={4}>4 Spaces</option>
            </select>
          )}

          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={sortKeys}
              onChange={(e) => setSortKeys(e.target.checked)}
              className="rounded accent-blue-600"
            />
            Sort Keys
          </label>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setInput(SAMPLE_JSON)}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400"
          >
            Load Sample
          </button>
          <button
            type="button"
            onClick={() => setInput("")}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white dark:bg-slate-800 text-rose-600 dark:text-rose-400 border border-slate-200 dark:border-slate-700 hover:border-rose-400"
          >
            <Trash2 size={13} /> Clear
          </button>
        </div>
      </div>

      <div
        className={`flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border ${
          analysis.valid
            ? "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300"
            : "bg-rose-50 dark:bg-rose-950/30 border-rose-200 dark:border-rose-800/60 text-rose-700 dark:text-rose-300"
        }`}
      >
        <div className="flex items-center gap-2">
          {analysis.valid ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
          <span>{analysis.valid ? "Valid RFC 8259 JSON" : analysis.error}</span>
        </div>
        {analysis.valid && <span>Output size: {analysis.bytes} bytes</span>}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Raw Input JSON
          </label>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            rows={14}
            spellCheck={false}
            placeholder='{"key": "value"}'
            className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              Formatted Output
            </label>
            <button
              type="button"
              onClick={handleCopy}
              disabled={!analysis.valid}
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 disabled:opacity-40"
            >
              {copied ? <Check size={13} /> : <Copy size={13} />}
              <span>{copied ? "Copied!" : "Copy Output"}</span>
            </button>
          </div>
          <textarea
            readOnly
            value={analysis.output}
            rows={14}
            spellCheck={false}
            placeholder="Formatted output appears here..."
            className="w-full p-4 rounded-2xl bg-slate-900 text-emerald-300 border border-slate-800 font-mono text-xs sm:text-sm focus:outline-none"
          />
        </div>
      </div>
    </div>
  )
}
