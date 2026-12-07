"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Calculator, CheckCircle2, MessageCircle } from "lucide-react"
import { personalInfo } from "@/lib/data"

const PROJECT_TYPES = [
  { id: "website", label: "Business / Portfolio / E-Commerce Website", baseWeeks: 2, baseInr: 25000 },
  { id: "fullstack-web", label: "Full-Stack Website / CRM / Portal", baseWeeks: 4, baseInr: 55000 },
  { id: "mobile", label: "Mobile App (React Native / Android / iOS)", baseWeeks: 5, baseInr: 75000 },
  { id: "fintech", label: "FinTech / Loan / Payment Platform", baseWeeks: 6, baseInr: 110000 },
  { id: "ai", label: "AI Vision / Smart Assistant App", baseWeeks: 4, baseInr: 85000 },
  { id: "seo-web", label: "High-SEO Next.js Website + Interactive Tools", baseWeeks: 3, baseInr: 45000 },
] as const

const FEATURE_ADDONS = [
  { id: "auth", label: "OTP / Auth + Role Access", weeks: 1, inr: 15000 },
  { id: "payments", label: "Payment Gateway / e-Mandate / Subscriptions", weeks: 1.5, inr: 25000 },
  { id: "ai-api", label: "AI Vision / LLM / Voice Integration", weeks: 1.5, inr: 30000 },
  { id: "admin", label: "Admin Dashboard & Analytics", weeks: 2, inr: 35000 },
  { id: "seo-domain", label: "Website SEO, Domain, Cloudflare & Analytics", weeks: 0.5, inr: 8000 },
  { id: "store", label: "Play Store & App Store Release + Crashlytics", weeks: 1, inr: 15000 },
] as const

function formatINR(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

function formatUSD(value: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export default function ProjectEstimator() {
  const [projectType, setProjectType] = useState<string>("mobile")
  const [scale, setScale] = useState<"mvp" | "growth" | "enterprise">("growth")
  const [speed, setSpeed] = useState<"standard" | "rush">("standard")
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(["auth", "payments", "store"])

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const estimate = useMemo(() => {
    const typeObj = PROJECT_TYPES.find((t) => t.id === projectType) || PROJECT_TYPES[0]
    const scaleMultiplier = scale === "mvp" ? 0.85 : scale === "growth" ? 1.15 : 1.55
    const speedMultiplier = speed === "rush" ? 1.2 : 1.0

    const addonItems = FEATURE_ADDONS.filter((f) => selectedFeatures.includes(f.id))
    const addonWeeks = addonItems.reduce((sum, f) => sum + f.weeks, 0)
    const addonInr = addonItems.reduce((sum, f) => sum + f.inr, 0)

    const rawWeeks = (typeObj.baseWeeks + addonWeeks) * (scale === "enterprise" ? 1.3 : 1.0)
    const minWeeks = Math.max(2, Math.round(rawWeeks * (speed === "rush" ? 0.75 : 0.9)))
    const maxWeeks = Math.max(minWeeks + 1, Math.round(rawWeeks * 1.2))

    const baseTotalInr = (typeObj.baseInr + addonInr) * scaleMultiplier * speedMultiplier
    const minInr = Math.round(baseTotalInr * 0.9 / 5000) * 5000
    const maxInr = Math.round(baseTotalInr * 1.15 / 5000) * 5000
    const minUsd = Math.round((minInr / 84) / 100) * 100
    const maxUsd = Math.round((maxInr / 84) / 100) * 100

    const brief = `Hi Praful! I used your Project Estimator:\n- Type: ${typeObj.label}\n- Scale: ${scale.toUpperCase()} (${speed === "rush" ? "Fast-Track" : "Standard"})\n- Modules: ${addonItems.map((a) => a.label).join(", ") || "Core Setup"}\n- Est. Timeline: ${minWeeks}-${maxWeeks} weeks\n- Est. Budget: ${formatINR(minInr)} - ${formatINR(maxInr)} (~${formatUSD(minUsd)} - ${formatUSD(maxUsd)})`

    return {
      typeLabel: typeObj.label,
      minWeeks,
      maxWeeks,
      minInr,
      maxInr,
      minUsd,
      maxUsd,
      whatsappHref: `https://wa.me/${personalInfo.whatsappNumber.replace(/\D/g, "")}?text=${encodeURIComponent(brief)}`,
    }
  }, [projectType, scale, speed, selectedFeatures])

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-6 sm:p-8 shadow-xl shadow-slate-200/40 dark:shadow-none">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-5 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            <Calculator size={14} /> Interactive Scope Calculator
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Project Cost &amp; Timeline Estimator
          </h2>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          Instant Ballpark Quote
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              1. What are we building?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PROJECT_TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setProjectType(t.id)}
                  className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-bold transition-all ${
                    projectType === t.id
                      ? "bg-blue-600 text-white border-blue-500 shadow-md"
                      : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                2. Product Stage
              </p>
              <div className="flex gap-2">
                {(["mvp", "growth", "enterprise"] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setScale(s)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold capitalize border ${
                      scale === s
                        ? "bg-blue-600 text-white border-blue-500"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                3. Delivery Speed
              </p>
              <div className="flex gap-2">
                {(
                  [
                    { id: "standard", label: "Standard" },
                    { id: "rush", label: "Fast-Track" },
                  ] as const
                ).map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => setSpeed(sp.id)}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold border ${
                      speed === sp.id
                        ? "bg-purple-600 text-white border-purple-500"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
              4. Select Feature Modules
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {FEATURE_ADDONS.map((f) => {
                const active = selectedFeatures.includes(f.id)
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => toggleFeature(f.id)}
                    className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center gap-2 transition-colors ${
                      active
                        ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-800 dark:text-emerald-300"
                        : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300"
                    }`}
                  >
                    <CheckCircle2
                      size={15}
                      className={active ? "text-emerald-500 flex-shrink-0" : "text-slate-400 flex-shrink-0"}
                    />
                    <span>{f.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl bg-slate-900 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-7 border border-indigo-500/30">
          <div className="space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
              Estimated Delivery Plan
            </p>
            <div>
              <p className="text-xs text-slate-300">Estimated Investment (INR)</p>
              <p className="text-2xl sm:text-3xl font-extrabold text-white mt-0.5">
                {formatINR(estimate.minInr)} – {formatINR(estimate.maxInr)}
              </p>
              <p className="text-xs text-cyan-300 font-semibold mt-0.5">
                International Equivalent: {formatUSD(estimate.minUsd)} – {formatUSD(estimate.maxUsd)}
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-white/10 border border-white/15">
              <p className="text-xs text-slate-300">Projected Delivery Timeline</p>
              <p className="text-xl font-extrabold text-emerald-300 mt-0.5">
                {estimate.minWeeks} – {estimate.maxWeeks} Weeks
              </p>
              <p className="text-[11px] text-slate-300 mt-1">
                Includes architecture setup, weekly milestone demos, QA &amp; deployment.
              </p>
            </div>
          </div>

          <div className="space-y-2.5 pt-6">
            <a
              href={estimate.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold text-xs sm:text-sm transition-colors"
            >
              <MessageCircle size={16} />
              <span>Send This Estimate on WhatsApp</span>
            </a>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <span>Schedule Discovery Call</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
