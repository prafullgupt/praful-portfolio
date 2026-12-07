"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Sparkles } from "lucide-react"

const STACKS = [
  "React Native + Expo Router (TypeScript)",
  "Next.js 15 App Router + Tailwind CSS",
  "Android Kotlin + Jetpack Compose + MVVM",
  "FinTech Backend API (Node.js / Payments)",
] as const

const TASKS = [
  "Generate Production `.cursorrules` File",
  "Feature Architecture & Code Implementation",
  "Performance Optimization & Memory Audit",
  "Security & Payment Hardening Review",
  "Bug Root-Cause Analysis & Fix Plan",
] as const

export default function AiPromptCursorBuilderTool() {
  const [stack, setStack] = useState<string>(STACKS[0])
  const [task, setTask] = useState<string>(TASKS[0])
  const [featureGoal, setFeatureGoal] = useState("Build offline-resilient loan KYC upload screen with retry queue and encrypted token storage.")
  const [strictRules, setStrictRules] = useState<string[]>([
    "Strict TypeScript (no any)",
    "Small reusable components & early returns",
    "Zero hardcoded secrets / env validation",
    "Accessible labels & mobile-first layout",
  ])
  const [copied, setCopied] = useState(false)

  const toggleRule = (rule: string) => {
    setStrictRules((prev) =>
      prev.includes(rule) ? prev.filter((r) => r !== rule) : [...prev, rule]
    )
  }

  const promptText = useMemo(() => {
    const ruleBullets = strictRules.map((r) => `- ${r}`).join("\n")

    if (task.includes(".cursorrules")) {
      return `# Project Engineering Rules (${stack})

You are a Senior Staff Engineer specializing in ${stack}.
Follow these mandatory guidelines on every edit:

## Core Architecture & Quality Rules
${ruleBullets}
- Separate UI presentation from business logic, API clients, and state hooks.
- Never silently swallow errors; surface deterministic user-friendly fallback states.
- Preserve existing comments, documentation, and working conventions unless directly modified.

## Context Goal
${featureGoal}

## Before Finalizing Any Change
1. Verify TypeScript types, edge cases (loading, empty, offline, error), and security boundaries.
2. Run lint and production build verification commands.`
    }

    return `Role: Act as a Principal Engineer specializing in ${stack}.
Objective (${task}):
${featureGoal}

Engineering Constraints:
${ruleBullets}

Required Output Format:
1. Architectural breakdown & edge-case risks (race conditions, retries, auth/security).
2. Clean, production-ready code with zero placeholder TODOs.
3. Exact verification & test checklist before shipping.`
  }, [stack, task, featureGoal, strictRules])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(promptText)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Target Tech Stack
          </label>
          <select
            value={stack}
            onChange={(e) => setStack(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
          >
            {STACKS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
            Workflow Mode
          </label>
          <select
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
          >
            {TASKS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
          Feature / Problem Description
        </label>
        <textarea
          rows={3}
          value={featureGoal}
          onChange={(e) => setFeatureGoal(e.target.value)}
          className="w-full p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          "Strict TypeScript (no any)",
          "Small reusable components & early returns",
          "Zero hardcoded secrets / env validation",
          "Accessible labels & mobile-first layout",
          "Offline error recovery & retry safety",
        ].map((rule) => {
          const active = strictRules.includes(rule)
          return (
            <button
              key={rule}
              type="button"
              onClick={() => toggleRule(rule)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                active
                  ? "bg-purple-50 dark:bg-purple-950/60 border-purple-500 text-purple-700 dark:text-purple-300"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
              }`}
            >
              {rule}
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-600 dark:text-purple-400">
          <Sparkles size={14} /> Ready for Cursor, Claude, or ChatGPT
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? "Copied Prompt!" : "Copy Prompt"}</span>
        </button>
      </div>

      <pre className="p-4 sm:p-5 rounded-2xl bg-slate-950 text-slate-100 font-mono text-xs leading-relaxed overflow-x-auto border border-slate-800">
        {promptText}
      </pre>
    </div>
  )
}
