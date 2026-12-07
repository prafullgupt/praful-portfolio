"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Search, Wrench, X } from "lucide-react"
import type { DeveloperToolMeta, ToolCategory } from "@/lib/tools-data"

interface ToolsListClientProps {
  tools: DeveloperToolMeta[]
  categories: ToolCategory[]
}

export default function ToolsListClient({ tools, categories }: ToolsListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredTools = tools.filter((tool) => {
    const matchesCat = selectedCategory === "All" || tool.category === selectedCategory
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      q === "" ||
      tool.name.toLowerCase().includes(q) ||
      tool.shortName.toLowerCase().includes(q) ||
      tool.tagline.toLowerCase().includes(q) ||
      tool.category.toLowerCase().includes(q) ||
      tool.keywords.some((kw) => kw.toLowerCase().includes(q))
    return matchesCat && matchesSearch
  })

  return (
    <div className="space-y-8">
      <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          {["All", ...categories].map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-72 flex-shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${tools.length} free tools...`}
            aria-label="Search developer and finance tools"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear tool search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {filteredTools.length === 0 ? (
        <div className="text-center py-14 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <Wrench className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No tools matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All")
              setSearchQuery("")
            }}
            className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTools.map((tool) => (
            <article
              key={tool.slug}
              className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`p-5 bg-slate-900 bg-gradient-to-br ${tool.accentGradient} text-white`}>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold mb-3">
                    <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                      {tool.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/25">
                      {tool.badge}
                    </span>
                  </div>
                  <h2 className="text-lg sm:text-xl font-extrabold leading-snug">
                    {tool.name}
                  </h2>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {tool.tagline}
                  </p>
                  <ul className="space-y-2">
                    {tool.features.slice(0, 3).map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                <Link
                  href={`/tools/${tool.slug}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors"
                >
                  <span>Open {tool.shortName}</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
