"use client"

import { useEffect, useState } from "react"
import { CheckCircle2, RotateCcw, ShieldCheck } from "lucide-react"

interface ChecklistItem {
  id: string
  group: "Google Play" | "Apple App Store" | "Security & QA"
  title: string
  detail: string
}

const RELEASE_ITEMS: ChecklistItem[] = [
  { id: "target-sdk", group: "Google Play", title: "Target API Level meets current Google Play requirement", detail: "Verify targetSdkVersion in build.gradle / app.config.ts matches latest Play Console policy." },
  { id: "data-safety", group: "Google Play", title: "Data Safety Form + Privacy Policy URL verified", detail: "Declare Firebase Analytics, Crashlytics, and device IDs accurately with working HTTPS policy link." },
  { id: "account-del", group: "Google Play", title: "In-App & Web Account Deletion URL published", detail: "Mandatory for apps supporting user account creation." },
  { id: "aab-signing", group: "Google Play", title: "Signed AAB tested with R8 / ProGuard shrink enabled", detail: "Install release APK/AAB on a physical Android device to catch obfuscation crashes." },
  { id: "ios-privacy", group: "Apple App Store", title: "PrivacyInfo.xcprivacy manifest included", detail: "Required Apple API reason declarations for UserDefaults, file timestamps, and disk space." },
  { id: "demo-creds", group: "Apple App Store", title: "Active Reviewer Demo Credentials & OTP bypass provided", detail: "Prevent Guideline 2.1 rejections by providing working non-expiring test login credentials." },
  { id: "no-secrets", group: "Security & QA", title: "Zero private API keys inside APK/IPA bundle", detail: "Inspect compiled JS/native strings to ensure only public keys exist client-side." },
  { id: "crashlytics", group: "Security & QA", title: "Firebase Crashlytics & staged 10% rollout configured", detail: "Monitor crash-free sessions above 99.9% during staged rollout before 100% release." },
]

const STORAGE_KEY = "pg_release_checklist_checked"

export default function ReleaseChecklistTool() {
  const [checked, setChecked] = useState<string[]>([])

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed)) setChecked(parsed)
      }
    } catch {
      // Ignore storage failures
    }
  }, [])

  const toggleItem = (id: string) => {
    setChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next))
      } catch {
        // Ignore storage failures
      }
      return next
    })
  }

  const resetAll = () => {
    setChecked([])
    try {
      localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore storage failures
    }
  }

  const progress = Math.round((checked.length / RELEASE_ITEMS.length) * 100)

  return (
    <div className="space-y-5">
      <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Production Release Readiness
          </p>
          <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-0.5">
            {checked.length} / {RELEASE_ITEMS.length} Checks Passed ({progress}%)
          </p>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 w-max"
        >
          <RotateCcw size={13} /> Reset Checklist
        </button>
      </div>

      <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="space-y-2.5">
        {RELEASE_ITEMS.map((item) => {
          const isDone = checked.includes(item.id)
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                isDone
                  ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800/70"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-blue-400"
              }`}
            >
              <CheckCircle2
                size={18}
                className={`flex-shrink-0 mt-0.5 ${
                  isDone ? "text-emerald-500" : "text-slate-300 dark:text-slate-600"
                }`}
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.group}
                  </span>
                  <span
                    className={`text-xs sm:text-sm font-bold ${
                      isDone
                        ? "line-through text-slate-500 dark:text-slate-400"
                        : "text-slate-900 dark:text-white"
                    }`}
                  >
                    {item.title}
                  </span>
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400">{item.detail}</p>
              </div>
            </button>
          )
        })}
      </div>

      {progress === 100 && (
        <div className="p-4 rounded-2xl bg-emerald-600 text-white text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg">
          <ShieldCheck size={18} />
          <span>100% Release Ready! Safe to upload to Google Play Console &amp; App Store Connect.</span>
        </div>
      )}
    </div>
  )
}
