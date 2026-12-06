"use client"

import { useState } from "react"
import { Check, Copy, Smartphone } from "lucide-react"

const AVAILABLE_PLUGINS = [
  "expo-router",
  "expo-secure-store",
  "expo-splash-screen",
  "expo-notifications",
  "expo-camera",
  "expo-local-authentication",
]

export default function ExpoConfigGeneratorTool() {
  const [appName, setAppName] = useState("CreditMitra")
  const [slug, setSlug] = useState("creditmitra-app")
  const [bundleId, setBundleId] = useState("com.creditmitra")
  const [scheme, setScheme] = useState("creditmitra")
  const [newArch, setNewArch] = useState(true)
  const [selectedPlugins, setSelectedPlugins] = useState<string[]>([
    "expo-router",
    "expo-secure-store",
    "expo-splash-screen",
  ])
  const [activeFile, setActiveFile] = useState<"app.config.ts" | "eas.json">("app.config.ts")
  const [copied, setCopied] = useState(false)

  const togglePlugin = (plugin: string) => {
    setSelectedPlugins((prev) =>
      prev.includes(plugin) ? prev.filter((p) => p !== plugin) : [...prev, plugin]
    )
  }

  const appConfigCode = `import type { ExpoConfig, ConfigContext } from "expo/config";

const variant = process.env.APP_VARIANT ?? "production";
const isDev = variant === "development";
const isStaging = variant === "staging";

const suffix = isDev ? ".dev" : isStaging ? ".staging" : "";
const nameSuffix = isDev ? " (Dev)" : isStaging ? " (QA)" : "";

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: ${JSON.stringify(appName)} + nameSuffix,
  slug: ${JSON.stringify(slug)},
  version: "1.0.0",
  orientation: "portrait",
  scheme: ${JSON.stringify(scheme)},
  userInterfaceStyle: "automatic",
  newArchEnabled: ${newArch},
  ios: {
    supportsTablet: true,
    bundleIdentifier: ${JSON.stringify(bundleId)} + suffix,
  },
  android: {
    package: ${JSON.stringify(bundleId)} + suffix,
    adaptiveIcon: {
      foregroundImage: "./assets/images/adaptive-icon.png",
      backgroundColor: "#ffffff",
    },
  },
  plugins: ${JSON.stringify(selectedPlugins, null, 2).replace(/\n/g, "\n  ")},
  experiments: {
    typedRoutes: true,
  },
});`

  const easJsonCode = JSON.stringify(
    {
      cli: { version: ">= 12.0.0", appVersionSource: "remote" },
      build: {
        development: {
          developmentClient: true,
          distribution: "internal",
          env: { APP_VARIANT: "development" },
        },
        preview: {
          distribution: "internal",
          android: { buildType: "apk" },
          env: { APP_VARIANT: "staging" },
        },
        production: {
          autoIncrement: true,
          env: { APP_VARIANT: "production" },
        },
      },
      submit: {
        production: {},
      },
    },
    null,
    2
  )

  const code = activeFile === "app.config.ts" ? appConfigCode : easJsonCode

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            App Display Name
          </label>
          <input
            type="text"
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Expo Project Slug
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Android Package / iOS Bundle ID
          </label>
          <input
            type="text"
            value={bundleId}
            onChange={(e) => setBundleId(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Deep Link URI Scheme
          </label>
          <input
            type="text"
            value={scheme}
            onChange={(e) => setScheme(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>

        <div className="sm:col-span-2 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Smartphone size={14} className="text-blue-500" />
              Expo Config Plugins
            </span>
            <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer">
              <input
                type="checkbox"
                checked={newArch}
                onChange={(e) => setNewArch(e.target.checked)}
                className="rounded accent-blue-600"
              />
              Enable New Architecture (Fabric / JSI)
            </label>
          </div>
          <div className="flex flex-wrap gap-2">
            {AVAILABLE_PLUGINS.map((plugin) => {
              const active = selectedPlugins.includes(plugin)
              return (
                <button
                  key={plugin}
                  type="button"
                  onClick={() => togglePlugin(plugin)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold border transition-colors ${
                    active
                      ? "bg-blue-600 text-white border-blue-600"
                      : "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
                  }`}
                >
                  {plugin}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
          <div className="flex gap-2">
            {(["app.config.ts", "eas.json"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFile(tab)}
                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                  activeFile === tab ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copied ? "Copied" : `Copy ${activeFile}`}</span>
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-200 leading-relaxed">
          <code>{code}</code>
        </pre>
      </div>
    </div>
  )
}
