import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, ShieldCheck, Wrench } from "lucide-react"
import { DEVELOPER_TOOLS } from "@/lib/tools-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Free Online Developer & Mobile Engineering Tools",
  description:
    "Interactive client-side developer utilities built by Praful Gupta: JSON Formatter & Validator, JWT Claims Decoder, Android DP/PX Converter, SEO Meta & Next.js Metadata Generator, Regex Tester, and WCAG Color Contrast Checker.",
  path: "/tools",
  keywords: [
    "developer tools online",
    "JSON formatter",
    "JWT decoder",
    "Android dp px converter",
    "SEO meta tag generator",
    "Regex tester",
    "WCAG color contrast checker",
  ],
})

export default function ToolsIndexPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Developer & Mobile Engineering Tools Suite",
    url: `${siteUrl}/tools`,
    description:
      "Privacy-first interactive utilities running 100% inside your browser for mobile, web, and API engineers.",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: DEVELOPER_TOOLS.map((tool, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/tools/${tool.slug}`,
        name: tool.name,
      })),
    },
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-4">
            <Wrench size={14} />
            <span>Interactive Engineering Utilities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Free Developer &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">
              Mobile Engineering Tools
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            Fast, zero-tracking utilities designed for React Native, Android, FinTech, and full-stack Next.js developers. Every calculation, validation, and token decode executes strictly inside your browser—nothing you paste ever leaves your device.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <ShieldCheck size={15} className="text-emerald-500" />
            <span>100% Client-Side Execution • No Server Uploads • No Sign-Up Required</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEVELOPER_TOOLS.map((tool) => (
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
      </div>
      <SponsoredAdSection />
    </main>
  )
}
