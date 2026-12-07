"use client"

import { useMemo, useState } from "react"
import { IndianRupee, Sparkles, TrendingUp } from "lucide-react"

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

function calcNewRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0
  // FY 2025-26 / 2026-27 Budget slabs:
  // 0-4L: 0%, 4-8L: 5%, 8-12L: 10%, 12-16L: 15%, 16-20L: 20%, 20-24L: 25%, >24L: 30%
  const slabs: [number, number, number][] = [
    [400000, 800000, 0.05],
    [800000, 1200000, 0.1],
    [1200000, 1600000, 0.15],
    [1600000, 2000000, 0.2],
    [2000000, 2400000, 0.25],
    [2400000, Infinity, 0.3],
  ]

  let tax = 0
  for (const [low, high, rate] of slabs) {
    if (taxableIncome > low) {
      tax += (Math.min(taxableIncome, high) - low) * rate
    }
  }

  // Section 87A rebate up to ₹12,00,000 taxable income + marginal relief just above ₹12L
  if (taxableIncome <= 1200000) {
    tax = 0
  } else {
    const excessOver12L = taxableIncome - 1200000
    if (tax > excessOver12L) {
      tax = excessOver12L
    }
  }

  return tax * 1.04 // 4% Health & Education Cess
}

function calcOldRegimeTax(taxableIncome: number): number {
  if (taxableIncome <= 0) return 0
  // Standard Old Regime slabs (< 60 yrs): 0-2.5L: 0%, 2.5-5L: 5%, 5-10L: 20%, >10L: 30%
  let tax = 0
  if (taxableIncome > 250000) {
    tax += (Math.min(taxableIncome, 500000) - 250000) * 0.05
  }
  if (taxableIncome > 500000) {
    tax += (Math.min(taxableIncome, 1000000) - 500000) * 0.2
  }
  if (taxableIncome > 1000000) {
    tax += (taxableIncome - 1000000) * 0.3
  }
  if (taxableIncome <= 500000) {
    tax = 0
  }
  return tax * 1.04
}

export default function SalaryTaxCalculatorTool() {
  const [annualCtc, setAnnualCtc] = useState<number>(1500000)
  const [employerPfIncluded, setEmployerPfIncluded] = useState<boolean>(true)
  const [monthlyPf, setMonthlyPf] = useState<number>(3600)
  const [deduction80C, setDeduction80C] = useState<number>(150000)
  const [deduction80D, setDeduction80D] = useState<number>(25000)
  const [hraOrHomeLoan, setHraOrHomeLoan] = useState<number>(180000)
  const [professionalTaxAnnual, setProfessionalTaxAnnual] = useState<number>(2400)

  const result = useMemo(() => {
    const ctc = Math.max(100000, annualCtc || 0)
    const annualEmployeePf = Math.max(0, monthlyPf || 0) * 12
    const annualEmployerPf = employerPfIncluded ? annualEmployeePf : 0
    const grossSalary = Math.max(0, ctc - annualEmployerPf)

    const newTaxable = Math.max(0, grossSalary - 75000)
    const newTax = calcNewRegimeTax(newTaxable)

    const oldExemptions =
      50000 +
      Math.min(150000, Math.max(0, deduction80C || 0)) +
      Math.min(100000, Math.max(0, deduction80D || 0)) +
      Math.max(0, hraOrHomeLoan || 0) +
      Math.max(0, professionalTaxAnnual || 0)
    const oldTaxable = Math.max(0, grossSalary - oldExemptions)
    const oldTax = calcOldRegimeTax(oldTaxable)

    const betterRegime = newTax <= oldTax ? "New Regime" : "Old Regime"
    const taxSavings = Math.abs(oldTax - newTax)
    const chosenTax = Math.min(newTax, oldTax)

    const annualInHand = Math.max(
      0,
      grossSalary - annualEmployeePf - Math.max(0, professionalTaxAnnual || 0) - chosenTax
    )
    const monthlyInHand = annualInHand / 12

    return {
      grossSalary,
      annualEmployeePf,
      annualEmployerPf,
      newTaxable,
      newTax,
      oldTaxable,
      oldTax,
      betterRegime,
      taxSavings,
      annualInHand,
      monthlyInHand,
      newMonthlyInHand: Math.max(
        0,
        (grossSalary - annualEmployeePf - Math.max(0, professionalTaxAnnual || 0) - newTax) / 12
      ),
      oldMonthlyInHand: Math.max(
        0,
        (grossSalary - annualEmployeePf - Math.max(0, professionalTaxAnnual || 0) - oldTax) / 12
      ),
    }
  }, [
    annualCtc,
    employerPfIncluded,
    monthlyPf,
    deduction80C,
    deduction80D,
    hraOrHomeLoan,
    professionalTaxAnnual,
  ])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="font-bold text-slate-500 dark:text-slate-400">CTC Presets:</span>
        {[800000, 1200000, 1500000, 2400000, 3600000].map((ctc) => (
          <button
            key={ctc}
            type="button"
            onClick={() => setAnnualCtc(ctc)}
            className={`px-3 py-1.5 rounded-xl font-bold transition-colors ${
              annualCtc === ctc
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/60"
            }`}
          >
            {formatINR(ctc)}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Annual CTC (₹)
          </label>
          <input
            type="number"
            min={100000}
            step={50000}
            value={annualCtc}
            onChange={(e) => setAnnualCtc(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Monthly Employee EPF (₹)
          </label>
          <input
            type="number"
            min={0}
            step={500}
            value={monthlyPf}
            onChange={(e) => setMonthlyPf(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Annual Prof. Tax (₹)
          </label>
          <input
            type="number"
            min={0}
            step={200}
            value={professionalTaxAnnual}
            onChange={(e) => setProfessionalTaxAnnual(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            80C Deductions (Old Regime)
          </label>
          <input
            type="number"
            min={0}
            max={150000}
            step={10000}
            value={deduction80C}
            onChange={(e) => setDeduction80C(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            80D Health Insurance (Old)
          </label>
          <input
            type="number"
            min={0}
            max={100000}
            step={5000}
            value={deduction80D}
            onChange={(e) => setDeduction80D(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            HRA + Home Loan Interest (Old)
          </label>
          <input
            type="number"
            min={0}
            step={10000}
            value={hraOrHomeLoan}
            onChange={(e) => setHraOrHomeLoan(Number(e.target.value))}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={employerPfIncluded}
          onChange={(e) => setEmployerPfIncluded(e.target.checked)}
          className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />
        <span>Employer PF contribution is part of CTC (deduct {formatINR(result.annualEmployerPf)} before Gross)</span>
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-lg">
          <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-100 mb-1">
            <IndianRupee size={14} /> Best Monthly In-Hand
          </div>
          <p className="text-3xl font-extrabold">{formatINR(result.monthlyInHand)}</p>
          <p className="text-xs text-emerald-100 mt-1">
            {formatINR(result.annualInHand)} / year ({result.betterRegime})
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            New Tax Regime (FY 25-26/26-27)
          </p>
          <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
            {formatINR(result.newTax)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            In-Hand: {formatINR(result.newMonthlyInHand)}/mo (₹75K Std Ded)
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Old Tax Regime
          </p>
          <p className="text-2xl font-extrabold text-purple-600 dark:text-purple-400">
            {formatINR(result.oldTax)}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            In-Hand: {formatINR(result.oldMonthlyInHand)}/mo
          </p>
        </div>
      </div>

      <div className="p-4 rounded-2xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
          <Sparkles size={16} className="text-blue-600 dark:text-blue-400" />
          <span>
            Recommendation: Choose <strong>{result.betterRegime}</strong> to save{" "}
            <strong className="text-emerald-600 dark:text-emerald-400">
              {formatINR(result.taxSavings)}
            </strong>{" "}
            per year in income tax.
          </span>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <TrendingUp size={13} /> Gross Salary: {formatINR(result.grossSalary)}
        </span>
      </div>
    </div>
  )
}
