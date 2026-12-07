"use client"

import { useMemo, useState } from "react"
import { TrendingUp } from "lucide-react"

interface SipYearRow {
  year: number
  invested: number
  estimatedValue: number
  wealthGain: number
}

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export default function SipWealthCalculatorTool() {
  const [monthlySip, setMonthlySip] = useState<number>(15000)
  const [annualStepUp, setAnnualStepUp] = useState<number>(10)
  const [lumpsum, setLumpsum] = useState<number>(100000)
  const [expectedReturn, setExpectedReturn] = useState<number>(12)
  const [years, setYears] = useState<number>(15)

  const calc = useMemo(() => {
    const sipStart = Math.max(0, monthlySip || 0)
    const stepUpRate = Math.max(0, annualStepUp || 0) / 100
    const initialLump = Math.max(0, lumpsum || 0)
    const monthlyRate = Math.max(0, expectedReturn || 0) / 12 / 100
    const totalYears = Math.max(1, Math.min(40, Math.round(years || 1)))

    let corpus = initialLump
    let totalInvested = initialLump
    let currentSip = sipStart
    const rows: SipYearRow[] = []

    for (let yr = 1; yr <= totalYears; yr += 1) {
      for (let m = 1; m <= 12; m += 1) {
        corpus = (corpus + currentSip) * (1 + monthlyRate)
        totalInvested += currentSip
      }
      rows.push({
        year: yr,
        invested: totalInvested,
        estimatedValue: corpus,
        wealthGain: Math.max(0, corpus - totalInvested),
      })
      currentSip = currentSip * (1 + stepUpRate)
    }

    const totalGain = Math.max(0, corpus - totalInvested)
    const investedPct = corpus > 0 ? (totalInvested / corpus) * 100 : 100

    return {
      totalInvested,
      totalGain,
      finalValue: corpus,
      investedPct,
      gainPct: 100 - investedPct,
      rows,
    }
  }, [monthlySip, annualStepUp, lumpsum, expectedReturn, years])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">SIP Presets:</span>
        {[5000, 10000, 15000, 25000, 50000].map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setMonthlySip(amt)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              monthlySip === amt
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/60"
            }`}
          >
            {formatINR(amt)}/mo
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Monthly SIP (₹)
          </label>
          <input
            type="number"
            min={500}
            step={500}
            value={monthlySip}
            onChange={(e) => setMonthlySip(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Yearly Step-Up (%)
          </label>
          <input
            type="number"
            min={0}
            max={50}
            step={1}
            value={annualStepUp}
            onChange={(e) => setAnnualStepUp(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Initial Lumpsum (₹)
          </label>
          <input
            type="number"
            min={0}
            step={10000}
            value={lumpsum}
            onChange={(e) => setLumpsum(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Expected Return (% p.a.)
          </label>
          <input
            type="number"
            min={1}
            max={35}
            step={0.5}
            value={expectedReturn}
            onChange={(e) => setExpectedReturn(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Duration (Years)
          </label>
          <input
            type="number"
            min={1}
            max={40}
            value={years}
            onChange={(e) => setYears(Number(e.target.value))}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-white shadow-lg">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-100 mb-1">
            <TrendingUp size={14} /> Projected Wealth
          </div>
          <p className="text-3xl font-extrabold">{formatINR(calc.finalValue)}</p>
          <p className="text-xs text-emerald-100 mt-1">After {years} years</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Total Invested
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {formatINR(calc.totalInvested)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {calc.investedPct.toFixed(1)}% of corpus
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Estimated Wealth Gain
          </p>
          <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {formatINR(calc.totalGain)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {calc.gainPct.toFixed(1)}% compounding gains
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold">
          <span className="text-blue-600 dark:text-blue-400">
            Invested ({calc.investedPct.toFixed(1)}%)
          </span>
          <span className="text-emerald-600 dark:text-emerald-400">
            Wealth Gain ({calc.gainPct.toFixed(1)}%)
          </span>
        </div>
        <div className="w-full h-3.5 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-800 flex">
          <div className="bg-blue-600 h-full" style={{ width: `${calc.investedPct}%` }} />
          <div className="bg-emerald-500 h-full" style={{ width: `${calc.gainPct}%` }} />
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 font-bold">
            <tr>
              <th className="py-2.5 px-4">Year</th>
              <th className="py-2.5 px-4">Total Invested</th>
              <th className="py-2.5 px-4">Compounded Gains</th>
              <th className="py-2.5 px-4">Corpus Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {calc.rows.map((row) => (
              <tr key={row.year} className="bg-white dark:bg-slate-950/60">
                <td className="py-2.5 px-4 font-bold text-slate-900 dark:text-white">Year {row.year}</td>
                <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">
                  {formatINR(row.invested)}
                </td>
                <td className="py-2.5 px-4 text-emerald-600 dark:text-emerald-400 font-semibold">
                  {formatINR(row.wealthGain)}
                </td>
                <td className="py-2.5 px-4 font-extrabold text-slate-900 dark:text-white">
                  {formatINR(row.estimatedValue)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
