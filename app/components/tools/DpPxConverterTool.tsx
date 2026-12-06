"use client"

import { useState } from "react"
import { Smartphone } from "lucide-react"

const DENSITIES = [
  { key: "mdpi", label: "mdpi (1x Baseline)", dpi: 160, scale: 1 },
  { key: "hdpi", label: "hdpi (1.5x)", dpi: 240, scale: 1.5 },
  { key: "xhdpi", label: "xhdpi / @2x", dpi: 320, scale: 2 },
  { key: "xxhdpi", label: "xxhdpi / @3x", dpi: 480, scale: 3 },
  { key: "xxxhdpi", label: "xxxhdpi (4x)", dpi: 640, scale: 4 },
] as const

export default function DpPxConverterTool() {
  const [sourceValue, setSourceValue] = useState<string>("48")
  const [sourceUnit, setSourceUnit] = useState<string>("dp")
  const [rootFontPx, setRootFontPx] = useState<number>(16)

  const numericValue = parseFloat(sourceValue)
  const valid = !Number.isNaN(numericValue) && numericValue >= 0

  const baseDp = (() => {
    if (!valid) return 0
    if (sourceUnit === "dp") return numericValue
    const found = DENSITIES.find((d) => d.key === sourceUnit)
    return found ? numericValue / found.scale : numericValue
  })()

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Input Value
          </label>
          <input
            type="number"
            min={0}
            step="any"
            value={sourceValue}
            onChange={(e) => setSourceValue(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Source Bucket / Unit
          </label>
          <select
            value={sourceUnit}
            onChange={(e) => setSourceUnit(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="dp">dp / sp / iOS pt (1x logical)</option>
            {DENSITIES.map((d) => (
              <option key={d.key} value={d.key}>
                px @ {d.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Web Root Font (px)
          </label>
          <input
            type="number"
            min={8}
            max={32}
            value={rootFontPx}
            onChange={(e) => setRootFontPx(Math.max(8, Number(e.target.value) || 16))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">Common Android/RN Presets:</span>
        {[
          { label: "16dp (Padding)", val: "16", unit: "dp" },
          { label: "24dp (Icon)", val: "24", unit: "dp" },
          { label: "48dp (Min Touch Target)", val: "48", unit: "dp" },
          { label: "144px @ xxhdpi", val: "144", unit: "xxhdpi" },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => {
              setSourceValue(p.val)
              setSourceUnit(p.unit)
            }}
            className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">
            <Smartphone size={14} /> Logical Units (dp / sp / pt)
          </div>
          <p className="text-3xl font-extrabold">{valid ? baseDp.toFixed(2).replace(/\.00$/, "") : "—"} dp</p>
          <p className="text-xs text-blue-100 mt-1">
            Web CSS: {valid ? (baseDp / rootFontPx).toFixed(4).replace(/\.?0+$/, "") : "—"} rem
          </p>
        </div>

        {DENSITIES.map((d) => {
          const px = baseDp * d.scale
          return (
            <div
              key={d.key}
              className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-semibold mb-1">
                <span>{d.label}</span>
                <span>{d.dpi} dpi</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {valid ? Math.round(px * 100) / 100 : "—"} px
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                Scale factor: {d.scale}x
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}
