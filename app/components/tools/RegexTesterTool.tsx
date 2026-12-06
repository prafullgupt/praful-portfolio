"use client"

import { useState, useMemo } from "react"
import { AlertCircle, CheckCircle2 } from "lucide-react"

const PRESETS = [
  {
    name: "Email",
    pattern: "^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
    flags: "gm",
    sample: "prafullgoel7@gmail.com\nteam@creditmitra.in\ninvalid-email@",
  },
  {
    name: "Indian Phone (+91)",
    pattern: "^(\\+91[-\\s]?)?[6-9]\\d{9}$",
    flags: "gm",
    sample: "+91-7417319939\n+91 8057381969\n1234567890",
  },
  {
    name: "HTTPS URL",
    pattern: "https://[\\w.-]+(?:\\.[\\w\\.-]+)+[/\\w\\-._~:?#[\\]@!$&'()*+,;=.]*",
    flags: "g",
    sample: "Visit https://praful-gupta-portfolio.vercel.app/tools and https://www.creditmitra.in/ today.",
  },
  {
    name: "SemVer Version",
    pattern: "\\b(0|[1-9]\\d*)\\.(0|[1-9]\\d*)\\.(0|[1-9]\\d*)(?:-[a-zA-Z0-9.]+)?\\b",
    flags: "g",
    sample: "React Native 0.76.5, Next.js 15.0.0, Release 2.4.1-beta.1",
  },
]

export default function RegexTesterTool() {
  const [pattern, setPattern] = useState(PRESETS[2].pattern)
  const [flags, setFlags] = useState(PRESETS[2].flags)
  const [testText, setTestText] = useState(PRESETS[2].sample)

  const toggleFlag = (flag: string) => {
    setFlags((prev) => (prev.includes(flag) ? prev.replace(flag, "") : prev + flag))
  }

  const result = useMemo(() => {
    if (!pattern) {
      return { valid: false, error: "Enter a regular expression pattern.", matches: [], segments: [] }
    }
    try {
      const safeFlags = flags.includes("g") ? flags : `${flags}g`
      const regex = new RegExp(pattern, safeFlags)
      const matches: { value: string; index: number; groups: string[] }[] = []

      let match: RegExpExecArray | null
      let guard = 0
      while ((match = regex.exec(testText)) !== null && guard < 200) {
        guard += 1
        matches.push({
          value: match[0],
          index: match.index,
          groups: match.slice(1).map((g) => g ?? ""),
        })
        if (match[0] === "") {
          regex.lastIndex += 1
        }
        if (!flags.includes("g")) break
      }

      const segments: { text: string; isMatch: boolean }[] = []
      let cursor = 0
      for (const m of matches) {
        if (m.index > cursor) {
          segments.push({ text: testText.slice(cursor, m.index), isMatch: false })
        }
        segments.push({ text: m.value, isMatch: true })
        cursor = m.index + m.value.length
      }
      if (cursor < testText.length) {
        segments.push({ text: testText.slice(cursor), isMatch: false })
      }

      return { valid: true, error: "", matches, segments }
    } catch (err) {
      return {
        valid: false,
        error: err instanceof Error ? err.message : "Invalid regex syntax",
        matches: [],
        segments: [],
      }
    }
  }, [pattern, flags, testText])

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">Presets:</span>
        {PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setPattern(p.pattern)
              setFlags(p.flags)
              setTestText(p.sample)
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Pattern
          </label>
          <input
            type="text"
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            spellCheck={false}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Flags
          </label>
          <div className="flex gap-1.5">
            {["g", "i", "m", "s"].map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => toggleFlag(f)}
                className={`w-10 h-10 rounded-xl font-mono text-sm font-bold border transition-colors ${
                  flags.includes(f)
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Test Input
        </label>
        <textarea
          rows={5}
          value={testText}
          onChange={(e) => setTestText(e.target.value)}
          spellCheck={false}
          className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100"
        />
      </div>

      {!result.valid ? (
        <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-xs font-semibold text-rose-700 dark:text-rose-300">
          <AlertCircle size={15} />
          <span>{result.error}</span>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={15} />
            <span>{result.matches.length} match(es) found</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 text-slate-200 font-mono text-xs sm:text-sm whitespace-pre-wrap break-words leading-relaxed">
            {result.segments.map((seg, idx) =>
              seg.isMatch ? (
                <mark
                  key={idx}
                  className="bg-amber-400/30 text-amber-200 border border-amber-400/60 rounded px-1"
                >
                  {seg.text}
                </mark>
              ) : (
                <span key={idx}>{seg.text}</span>
              )
            )}
          </div>

          {result.matches.length > 0 && (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5">#</th>
                    <th className="px-4 py-2.5">Match</th>
                    <th className="px-4 py-2.5">Index</th>
                    <th className="px-4 py-2.5">Capture Groups</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {result.matches.slice(0, 20).map((m, idx) => (
                    <tr key={idx} className="bg-white dark:bg-slate-900">
                      <td className="px-4 py-2 font-mono">{idx + 1}</td>
                      <td className="px-4 py-2 font-mono font-bold text-blue-600 dark:text-blue-400">
                        {m.value}
                      </td>
                      <td className="px-4 py-2 font-mono">{m.index}</td>
                      <td className="px-4 py-2 font-mono text-slate-600 dark:text-slate-300">
                        {m.groups.length > 0 ? m.groups.join(", ") : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
