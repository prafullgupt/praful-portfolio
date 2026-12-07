"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Check, ChevronDown, ChevronUp, Copy, Download, FileCode2 } from "lucide-react"
import type { EngineeringResource } from "@/lib/resources-data"

interface ResourcesClientProps {
  resources: EngineeringResource[]
}

export default function ResourcesClient({ resources }: ResourcesClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [expandedSlug, setExpandedSlug] = useState<string>(resources[0]?.slug || "")
  const [copiedSlug, setCopiedSlug] = useState<string>("")

  const categories = ["All", "Starter Kits", "Checklists", "AI Prompts", "Security & SEO"]

  const filtered = resources.filter(
    (item) => selectedCategory === "All" || item.category === selectedCategory
  )

  const handleCopy = async (item: EngineeringResource) => {
    await navigator.clipboard.writeText(item.content)
    setCopiedSlug(item.slug)
    setTimeout(() => setCopiedSlug(""), 1800)
  }

  const handleDownload = (item: EngineeringResource) => {
    const blob = new Blob([item.content], { type: "text/markdown;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = item.filename
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              selectedCategory === cat
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-blue-400 border border-slate-200 dark:border-slate-700"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-5">
        {filtered.map((item) => {
          const isOpen = expandedSlug === item.slug
          const isCopied = copiedSlug === item.slug
          return (
            <article
              key={item.slug}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm"
            >
              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
                      {item.category}
                    </span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
                      {item.badge}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    {item.filename}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {item.summary}
                </p>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-2.5 mb-5">
                  {item.highlights.map((h, idx) => (
                    <li
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200/80 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 font-medium"
                    >
                      • {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownload(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-colors"
                    >
                      <Download size={14} />
                      <span>Download .MD</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold"
                    >
                      {isCopied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      <span>{isCopied ? "Copied!" : "Copy All"}</span>
                    </button>
                    {item.relatedToolHref && (
                      <Link
                        href={item.relatedToolHref}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60 text-xs font-bold hover:underline"
                      >
                        <FileCode2 size={14} />
                        <span>{item.relatedToolLabel}</span>
                        <ArrowRight size={12} />
                      </Link>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedSlug(isOpen ? "" : item.slug)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    <span>{isOpen ? "Hide Preview" : "Preview Contents"}</span>
                    {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-950 p-5 sm:p-6">
                  <pre className="font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto max-h-[380px]">
                    {item.content}
                  </pre>
                </div>
              )}
            </article>
          )
        })}
      </div>
    </div>
  )
}
