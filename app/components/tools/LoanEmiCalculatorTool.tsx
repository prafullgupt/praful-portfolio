"use client"

import { useState, useMemo } from "react"
import { Calculator } from "lucide-react"

interface AmortizationRow {
  month: number
  emi: number
  principalPaid: number
  interestPaid: number
  balance: number
}

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export default function LoanEmiCalculatorTool() {
  const [principal, setPrincipal] = useState<number>(300000)
  const [annualRate, setAnnualRate] = useState<number>(14)
  const [tenureMonths, setTenureMonths] = useState<number>(24)
  const [showFullSchedule, setShowFullSchedule] = useState<boolean>(false)

  const calc = useMemo(() => {
    const p = Math.max(1000, principal || 0)
    const n = Math.max(1, Math.min(360, Math.round(tenureMonths || 1)))
    const r = Math.max(0, annualRate || 0) / 12 / 100

    const emi =
      r === 0
        ? p / n
        : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)

    const totalPayable = emi * n
    const totalInterest = totalPayable - p
    const interestShare = totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0

    const schedule: AmortizationRow[] = []
    let balance = p
    for (let month = 1; month <= n; month += 1) {
      const interestPaid = balance * r
      const principalPaid = Math.min(balance, emi - interestPaid)
      balance = Math.max(0, balance - principalPaid)
      schedule.push({
        month,
        emi,
        principalPaid,
        interestPaid,
        balance,
      })
    }

    return {
      emi,
      totalPayable,
      totalInterest,
      principalShare: 100 - interestShare,
      interestShare,
      schedule,
    }
  }, [principal, annualRate, tenureMonths])

  const displayedRows = showFullSchedule ? calc.schedule : calc.schedule.slice(0, 6)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">Loan Amount Presets:</span>
        {[100000, 300000, 500000, 1000000].map((amt) => (
          <button
            key={amt}
            type="button"
            onClick={() => setPrincipal(amt)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              principal === amt
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/60"
            }`}
          >
            {formatINR(amt)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Principal Amount (₹)
          </label>
          <input
            type="number"
            min={1000}
            step={5000}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Annual Interest Rate (% p.a.)
          </label>
          <input
            type="number"
            min={0}
            max={60}
            step={0.25}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Tenure (Months: 1–360)
          </label>
          <input
            type="number"
            min={1}
            max={360}
            value={tenureMonths}
            onChange={(e) => setTenureMonths(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">
            <Calculator size={14} /> Monthly EMI
          </div>
          <p className="text-3xl font-extrabold">{formatINR(calc.emi)}</p>
          <p className="text-xs text-blue-100 mt-1">per month for {tenureMonths} months</p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Total Interest Payable
          </p>
          <p className="text-2xl font-extrabold text-amber-600 dark:text-amber-400">
            {formatINR(calc.totalInterest)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {calc.interestShare.toFixed(1)}% of total outflow
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Total Amount Payable
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {formatINR(calc.totalPayable)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Principal ({calc.principalShare.toFixed(1)}%) + Interest
          </p>
        </div>
      </div>

      {/* Ratio Bar */}
      <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="flex justify-between text-xs font-bold mb-2">
          <span className="text-blue-600 dark:text-blue-400">
            Principal: {calc.principalShare.toFixed(1)}%
          </span>
          <span className="text-amber-600 dark:text-amber-400">
            Interest: {calc.interestShare.toFixed(1)}%
          </span>
        </div>
        <div className="w-full h-3 rounded-full overflow-hidden bg-amber-500/80 flex">
          <div
            className="h-full bg-blue-600 transition-all duration-300"
            style={{ width: `${calc.principalShare}%` }}
          />
        </div>
      </div>

      {/* Amortization Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            Monthly Repayment Schedule
          </h3>
          {calc.schedule.length > 6 && (
            <button
              type="button"
              onClick={() => setShowFullSchedule((prev) => !prev)}
              className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              {showFullSchedule ? "Show First 6 Months" : `Show All ${calc.schedule.length} Months`}
            </button>
          )}
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="px-4 py-2.5">Month</th>
                <th className="px-4 py-2.5">EMI</th>
                <th className="px-4 py-2.5">Principal</th>
                <th className="px-4 py-2.5">Interest</th>
                <th className="px-4 py-2.5">Closing Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {displayedRows.map((row) => (
                <tr key={row.month} className="bg-white dark:bg-slate-900">
                  <td className="px-4 py-2 font-mono font-semibold">#{row.month}</td>
                  <td className="px-4 py-2 font-mono">{formatINR(row.emi)}</td>
                  <td className="px-4 py-2 font-mono text-emerald-600 dark:text-emerald-400">
                    {formatINR(row.principalPaid)}
                  </td>
                  <td className="px-4 py-2 font-mono text-amber-600 dark:text-amber-400">
                    {formatINR(row.interestPaid)}
                  </td>
                  <td className="px-4 py-2 font-mono">{formatINR(row.balance)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
