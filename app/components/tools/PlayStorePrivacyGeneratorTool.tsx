"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Download } from "lucide-react"

const SDK_OPTIONS = [
  { id: "firebase-analytics", label: "Firebase Analytics / GA4", collects: "App interactions, device diagnostics, and crash events" },
  { id: "crashlytics", label: "Firebase Crashlytics", collects: "Crash logs, stack traces, and device OS metadata" },
  { id: "admob", label: "Google AdMob / AdSense", collects: "Advertising ID and contextual ad performance telemetry" },
  { id: "camera", label: "Camera / Photo Picker", collects: "User-selected images for scanning or profile upload" },
  { id: "location", label: "Approximate / Precise Location", collects: "Location data when explicitly authorized by the user" },
  { id: "payments", label: "Razorpay / Stripe / Play Billing", collects: "Transaction status and payment verification metadata" },
]

export default function PlayStorePrivacyGeneratorTool() {
  const [appName, setAppName] = useState("MyMobileApp")
  const [developerName, setDeveloperName] = useState("Praful Gupta")
  const [contactEmail, setContactEmail] = useState("support@example.com")
  const [websiteUrl, setWebsiteUrl] = useState("https://example.com")
  const [selectedSdks, setSelectedSdks] = useState<string[]>([
    "firebase-analytics",
    "crashlytics",
  ])
  const [activeOutput, setActiveOutput] = useState<"privacy" | "deletion">("privacy")
  const [formatMode, setFormatMode] = useState<"markdown" | "html">("markdown")
  const [copied, setCopied] = useState(false)

  const toggleSdk = (id: string) => {
    setSelectedSdks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const generatedText = useMemo(() => {
    const activeItems = SDK_OPTIONS.filter((s) => selectedSdks.includes(s.id))
    const today = new Date().toISOString().split("T")[0]

    if (activeOutput === "deletion") {
      if (formatMode === "html") {
        return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Account Deletion — ${appName}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6;">
  <h1>Account &amp; Data Deletion Request — ${appName}</h1>
  <p><strong>Developer / Operator:</strong> ${developerName}</p>
  <p><strong>Last Updated:</strong> ${today}</p>
  <h2>How to Delete Your Account</h2>
  <ol>
    <li>Open the <strong>${appName}</strong> app and navigate to <em>Settings → Account → Delete Account</em>.</li>
    <li>Or send an email to <a href="mailto:${contactEmail}?subject=Account%20Deletion%20Request%20(${encodeURIComponent(appName)})">${contactEmail}</a> from your registered email/phone.</li>
  </ol>
  <h2>Data Deleted vs Retained</h2>
  <ul>
    <li><strong>Deleted within 7–30 days:</strong> Profile details, authentication credentials, and user-uploaded media.</li>
    <li><strong>Retained where legally required:</strong> Statutory financial/invoice audit logs as mandated by applicable law.</li>
  </ul>
</body>
</html>`
      }

      return `# Account & Data Deletion Policy — ${appName}

**Developer / Organization:** ${developerName}  
**Contact Email:** ${contactEmail}  
**Last Updated:** ${today}

## How to Request Account Deletion
1. Inside **${appName}**, go to **Settings → Account → Delete Account**.
2. Alternatively, email **${contactEmail}** with the subject **"Account Deletion Request - ${appName}"** using your registered account email or phone number.

## What Data Is Deleted & Retention Window
- **Deleted within 7–30 business days:** User profile, personal identifiers, preferences, and app-generated records.
- **Temporarily retained (only if applicable):** Payment/tax audit records required by statutory regulations.`
    }

    const sdkBulletsMd = activeItems.length
      ? activeItems.map((s) => `- **${s.label}:** ${s.collects}`).join("\n")
      : "- Minimal technical logs solely required for app stability."

    const sdkBulletsHtml = activeItems.length
      ? activeItems.map((s) => `    <li><strong>${s.label}:</strong> ${s.collects}</li>`).join("\n")
      : "    <li>Minimal technical logs solely required for app stability.</li>"

    if (formatMode === "html") {
      return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><title>Privacy Policy — ${appName}</title></head>
<body style="font-family:system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.65;">
  <h1>Privacy Policy for ${appName}</h1>
  <p><strong>Effective Date:</strong> ${today} | <strong>Developer:</strong> ${developerName}</p>
  <p>${developerName} built the <strong>${appName}</strong> mobile application (${websiteUrl}). This page informs visitors of our policies regarding the collection, use, and disclosure of Personal Information.</p>
  <h2>1. Information &amp; Third-Party Services Used</h2>
  <ul>
${sdkBulletsHtml}
  </ul>
  <h2>2. Data Security &amp; Encryption</h2>
  <p>All network traffic is encrypted in transit using HTTPS/TLS. Sensitive credentials are stored using platform secure storage mechanisms.</p>
  <h2>3. Account Deletion &amp; User Rights</h2>
  <p>Users may request deletion of their account and associated data anytime via in-app settings or by contacting <a href="mailto:${contactEmail}">${contactEmail}</a>.</p>
</body>
</html>`
    }

    return `# Privacy Policy — ${appName}

**Effective Date:** ${today}  
**Developer / Entity:** ${developerName}  
**Website:** ${websiteUrl}  
**Support Email:** ${contactEmail}

## 1. Overview
${developerName} operates the **${appName}** application. We respect user privacy and collect only the data strictly needed to provide core functionality, crash diagnostics, and secure authentication.

## 2. Services & Data Categories
${sdkBulletsMd}

## 3. Data Encryption & Security
- All API communication uses HTTPS/TLS encryption in transit.
- Authentication tokens are stored securely on-device and never sold to third parties.

## 4. Account & Data Deletion
You can delete your account inside the app or by emailing **${contactEmail}**. Requests are processed within 7–30 days.`
  }, [appName, developerName, contactEmail, websiteUrl, selectedSdks, activeOutput, formatMode])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  const handleDownload = () => {
    const ext = formatMode === "html" ? "html" : "md"
    const name = `${activeOutput === "privacy" ? "privacy-policy" : "account-deletion"}.${ext}`
    const blob = new Blob([generatedText], { type: "text/plain;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = name
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            App Name
          </label>
          <input
            type="text"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Developer / Company
          </label>
          <input
            type="text"
            value={developerName}
            onChange={(e) => setDeveloperName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Support Email
          </label>
          <input
            type="email"
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Website URL
          </label>
          <input
            type="url"
            value={websiteUrl}
            onChange={(e) => setWebsiteUrl(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2.5">
          SDKs &amp; Permissions Declared in Data Safety
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {SDK_OPTIONS.map((sdk) => {
            const active = selectedSdks.includes(sdk.id)
            return (
              <button
                key={sdk.id}
                type="button"
                onClick={() => toggleSdk(sdk.id)}
                className={`p-3 rounded-xl border text-left text-xs font-semibold transition-colors ${
                  active
                    ? "bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300"
                    : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                {sdk.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveOutput("privacy")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              activeOutput === "privacy"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            }`}
          >
            Privacy Policy Page
          </button>
          <button
            type="button"
            onClick={() => setActiveOutput("deletion")}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold ${
              activeOutput === "deletion"
                ? "bg-blue-600 text-white"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
            }`}
          >
            Play Store Account Deletion Page
          </button>
          <button
            type="button"
            onClick={() => setFormatMode((m) => (m === "markdown" ? "html" : "markdown"))}
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
          >
            Format: {formatMode.toUpperCase()}
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "Copied!" : "Copy"}</span>
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold border border-slate-200 dark:border-slate-700"
          >
            <Download size={14} />
            <span>Download</span>
          </button>
        </div>
      </div>

      <pre className="p-4 sm:p-5 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800 max-h-[380px]">
        {generatedText}
      </pre>
    </div>
  )
}
