import Link from "next/link"
import { ArrowRight, ShieldCheck, Wrench } from "lucide-react"
import { DEVELOPER_TOOLS } from "@/lib/tools-data"

export default function FeaturedTools() {
  const topTools = DEVELOPER_TOOLS.slice(0, 6)

  return (
    <section
      id="tools"
      className="py-14 sm:py-24 bg-slate-50 dark:bg-gray-900/95 border-t border-slate-200/70 dark:border-slate-800/80 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-3">
              <Wrench size={14} />
              <span>Free Browser Utilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Interactive{" "}
              <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">
                Developer Tools
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Practical everyday utilities for Indian finance, salaried tax &amp; SIP planning, mobile apps, and AI workflows—running 100% locally in your browser.
            </p>
          </div>

          <Link
            href="/tools"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors w-max flex-shrink-0"
          >
            <span>Explore All {DEVELOPER_TOOLS.length} Tools</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="flex items-center justify-between mb-3 md:hidden">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Quick Utilities
          </span>
          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            Swipe tools →
          </span>
        </div>

        <div className="flex overflow-x-auto overscroll-x-contain snap-x snap-proximity gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 scrollbar-none">
          {topTools.map((tool) => (
            <Link
              key={tool.slug}
              href={`/tools/${tool.slug}`}
              className="group w-[82vw] max-w-[330px] md:w-auto md:max-w-none snap-start flex-shrink-0 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-5 sm:p-6 shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                    {tool.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <ShieldCheck size={12} />
                    {tool.badge}
                  </span>
                </div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2">
                  {tool.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {tool.tagline}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>Launch {tool.shortName}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

