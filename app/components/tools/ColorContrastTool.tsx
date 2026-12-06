"use client"

import { useState } from "react"
import { ArrowLeftRight, CheckCircle2, XCircle } from "lucide-react"

function hexToRgb(hex: string): [number, number, number] | null {
  const cleaned = hex.trim().replace(/^#/, "")
  if (!/^[0-9a-fA-F]{6}$/.test(cleaned)) return null
  return [
    parseInt(cleaned.slice(0, 2), 16),
    parseInt(cleaned.slice(2, 4), 16),
    parseInt(cleaned.slice(4, 6), 16),
  ]
}

function relativeLuminance([r, g, b]: [number, number, number]): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const s = c / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs
}

function contrastRatio(fgHex: string, bgHex: string): number | null {
  const fg = hexToRgb(fgHex)
  const bg = hexToRgb(bgHex)
  if (!fg || !bg) return null
  const l1 = relativeLuminance(fg)
  const l2 = relativeLuminance(bg)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const PALETTE_PRESETS = [
  { name: "Light Slate Text", fg: "#0F172A", bg: "#FFFFFF" },
  { name: "Dark Mode Blue Accent", fg: "#60A5FA", bg: "#0F172A" },
  { name: "Emerald CTA Button", fg: "#FFFFFF", bg: "#047857" },
  { name: "Muted Gray Warning", fg: "#94A3B8", bg: "#FFFFFF" },
]

export default function ColorContrastTool() {
  const [fg, setFg] = useState("#0F172A")
  const [bg, setBg] = useState("#FFFFFF")

  const ratio = contrastRatio(fg, bg)

  const checks = [
    { label: "AA Normal Text", threshold: 4.5 },
    { label: "AA Large Text / UI", threshold: 3.0 },
    { label: "AAA Normal Text", threshold: 7.0 },
    { label: "AAA Large Text", threshold: 4.5 },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">Quick Pairs:</span>
        {PALETTE_PRESETS.map((p) => (
          <button
            key={p.name}
            type="button"
            onClick={() => {
              setFg(p.fg)
              setBg(p.bg)
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/60"
          >
            {p.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-11 gap-4 items-end p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="sm:col-span-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Foreground (Text) Hex
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={hexToRgb(fg) ? fg : "#000000"}
              onChange={(e) => setFg(e.target.value.toUpperCase())}
              aria-label="Foreground color picker"
              className="w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer bg-transparent"
            />
            <input
              type="text"
              value={fg}
              onChange={(e) => setFg(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>
        </div>

        <div className="sm:col-span-1 flex justify-center">
          <button
            type="button"
            onClick={() => {
              const oldFg = fg
              setFg(bg)
              setBg(oldFg)
            }}
            aria-label="Swap foreground and background colors"
            className="p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-blue-500"
          >
            <ArrowLeftRight size={18} />
          </button>
        </div>

        <div className="sm:col-span-5">
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Background Surface Hex
          </label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={hexToRgb(bg) ? bg : "#ffffff"}
              onChange={(e) => setBg(e.target.value.toUpperCase())}
              aria-label="Background color picker"
              className="w-11 h-11 rounded-xl border border-slate-300 dark:border-slate-700 cursor-pointer bg-transparent"
            />
            <input
              type="text"
              value={bg}
              onChange={(e) => setBg(e.target.value)}
              className="flex-1 px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-sm font-bold text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 p-6 rounded-2xl bg-slate-900 text-white flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
              WCAG 2.1 Contrast Ratio
            </p>
            <p className="text-4xl font-extrabold mt-2">
              {ratio ? `${ratio.toFixed(2)} : 1` : "Invalid Hex"}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2.5 mt-6">
            {checks.map((c) => {
              const passes = ratio !== null && ratio >= c.threshold
              return (
                <div
                  key={c.label}
                  className={`p-3 rounded-xl border text-xs font-bold flex items-center gap-1.5 ${
                    passes
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                      : "bg-rose-500/15 border-rose-500/40 text-rose-300"
                  }`}
                >
                  {passes ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                  <span>{c.label}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div
          className="lg:col-span-7 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-center"
          style={{
            backgroundColor: hexToRgb(bg) ? bg : "#FFFFFF",
            color: hexToRgb(fg) ? fg : "#0F172A",
          }}
        >
          <p className="text-xs font-bold uppercase tracking-wider opacity-80 mb-2">
            Live Readability Preview
          </p>
          <h3 className="text-2xl font-extrabold mb-2">
            Large UI Heading Sample (24px Bold)
          </h3>
          <p className="text-sm leading-relaxed mb-4">
            Standard 14px–16px paragraph copy must achieve at least 4.5:1 contrast to pass WCAG 2.1 AA readability across mobile screens in sunlight and dark-mode environments.
          </p>
          <span
            className="inline-block w-max px-4 py-2 rounded-xl text-xs font-bold border"
            style={{ borderColor: hexToRgb(fg) ? fg : "#0F172A" }}
          >
            Interactive Button Sample
          </span>
        </div>
      </div>
    </div>
  )
}
