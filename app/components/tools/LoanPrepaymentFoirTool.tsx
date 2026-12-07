"use client"

import { useMemo, useState } from "react"
import { Calculator, ShieldCheck } from "lucide-react"

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export default function LoanPrepaymentFoirTool() {
  const [tab, setTab] = useState<"prepayment" | "foir">("prepayment")

  // Prepayment state
  const [principal, setPrincipal] = useState<number>(500000)
  const [rate, setRate] = useState<number>(13.5)
  const [tenureMonths, setTenureMonths] = useState<number>(36)
  const [extraMonthly, setExtraMonthly] = useState<number>(3000)
  const [lumpPrepay, setLumpPrepay] = useState<number>(50000)

  // FOIR Eligibility state
  const [netMonthlyIncome, setNetMonthlyIncome] = useState<number>(75000)
  const [existingEmis, setExistingEmis] = useState<number>(12000)
  const [foirLimitPct, setFoirLimitPct] = useState<number>(50)
  const [offerRate, setOfferRate] = useState<number>(13.5)
  const [offerTenure, setOfferTenure] = useState<number>(36)

  const prepayResult = useMemo(() => {
    const p = Math.max(10000, principal || 0)
    const n = Math.max(1, Math.min(360, Math.round(tenureMonths || 1)))
    const r = Math.max(0, rate || 0) / 12 / 100
    const baseEmi =
      r === 0 ? p / n : (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const baseTotalInterest = Math.max(0, baseEmi * n - p)

    let bal = Math.max(0, p - Math.max(0, lumpPrepay || 0))
    let actualInterest = 0
    let months = 0
    const monthlyPayment = baseEmi + Math.max(0, extraMonthly || 0)

    while (bal > 0.5 && months < 480) {
      months += 1
      const interest = bal * r
      const principalPaid = Math.min(bal, Math.max(1, monthlyPayment - interest))
      actualInterest += interest
      bal = Math.max(0, bal - principalPaid)
    }

    return {
      baseEmi,
      baseTotalInterest,
      newInterest: actualInterest,
      interestSaved: Math.max(0, baseTotalInterest - actualInterest),
      originalMonths: n,
      newMonths: months,
      monthsSaved: Math.max(0, n - months),
    }
  }, [principal, rate, tenureMonths, extraMonthly, lumpPrepay])

  const foirResult = useMemo(() => {
    const income = Math.max(10000, netMonthlyIncome || 0)
    const maxAllowedEmi = (income * Math.max(20, Math.min(75, foirLimitPct))) / 100
    const eligibleEmi = Math.max(0, maxAllowedEmi - Math.max(0, existingEmis || 0))
    const r = Math.max(0, offerRate || 0) / 12 / 100
    const n = Math.max(1, Math.min(360, Math.round(offerTenure || 1)))

    const maxLoanAmount =
      r === 0
        ? eligibleEmi * n
        : (eligibleEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n))

    const currentFoirRatio = ((Math.max(0, existingEmis || 0)) / income) * 100

    return {
      maxAllowedEmi,
      eligibleEmi,
      maxLoanAmount,
      currentFoirRatio,
    }
  }, [netMonthlyIncome, existingEmis, foirLimitPct, offerRate, offerTenure])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab("prepayment")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
            tab === "prepayment"
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          }`}
        >
          Loan Prepayment Savings
        </button>
        <button
          type="button"
          onClick={() => setTab("foir")}
          className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
            tab === "foir"
              ? "bg-blue-600 text-white shadow"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
          }`}
        >
          Personal Loan Eligibility (FOIR)
        </button>
      </div>

      {tab === "prepayment" ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Loan Principal (₹)
              </label>
              <input
                type="number"
                min={10000}
                step={10000}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Interest Rate (% p.a.)
              </label>
              <input
                type="number"
                min={1}
                max={48}
                step={0.25}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Tenure (Months)
              </label>
              <input
                type="number"
                min={1}
                max={360}
                value={tenureMonths}
                onChange={(e) => setTenureMonths(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Extra Monthly (₹)
              </label>
              <input
                type="number"
                min={0}
                step={500}
                value={extraMonthly}
                onChange={(e) => setExtraMonthly(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                One-Time Prepay (₹)
              </label>
              <input
                type="number"
                min={0}
                step={5000}
                value={lumpPrepay}
                onChange={(e) => setLumpPrepay(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-100 mb-1">
                <ShieldCheck size={14} /> Total Interest Saved
              </div>
              <p className="text-3xl font-extrabold">{formatINR(prepayResult.interestSaved)}</p>
              <p className="text-xs text-emerald-100 mt-1">
                Standard EMI: {formatINR(prepayResult.baseEmi)}/mo
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Tenure Reduced By
              </p>
              <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
                {prepayResult.monthsSaved} Months
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                New payoff: {prepayResult.newMonths} mo (vs {prepayResult.originalMonths} mo)
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Interest Outflow Comparison
              </p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {formatINR(prepayResult.newInterest)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Down from {formatINR(prepayResult.baseTotalInterest)}
              </p>
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Net Monthly Salary (₹)
              </label>
              <input
                type="number"
                min={10000}
                step={2500}
                value={netMonthlyIncome}
                onChange={(e) => setNetMonthlyIncome(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Existing EMIs (₹/mo)
              </label>
              <input
                type="number"
                min={0}
                step={1000}
                value={existingEmis}
                onChange={(e) => setExistingEmis(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Max FOIR Cap (%)
              </label>
              <input
                type="number"
                min={20}
                max={75}
                value={foirLimitPct}
                onChange={(e) => setFoirLimitPct(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Expected Rate (% p.a.)
              </label>
              <input
                type="number"
                min={1}
                max={48}
                step={0.25}
                value={offerRate}
                onChange={(e) => setOfferRate(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Loan Tenure (Months)
              </label>
              <input
                type="number"
                min={3}
                max={84}
                value={offerTenure}
                onChange={(e) => setOfferTenure(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-100 mb-1">
                <Calculator size={14} /> Eligible Loan Amount
              </div>
              <p className="text-3xl font-extrabold">{formatINR(foirResult.maxLoanAmount)}</p>
              <p className="text-xs text-blue-100 mt-1">At {foirLimitPct}% FOIR ceiling</p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Available Monthly EMI Capacity
              </p>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
                {formatINR(foirResult.eligibleEmi)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Max allowed total EMIs: {formatINR(foirResult.maxAllowedEmi)}
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
                Current Debt-to-Income (FOIR)
              </p>
              <p className="text-2xl font-extrabold text-slate-900 dark:text-white">
                {foirResult.currentFoirRatio.toFixed(1)}%
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                {foirResult.currentFoirRatio <= 45
                  ? "Healthy approval range"
                  : "High existing obligations"}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
