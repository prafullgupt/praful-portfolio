import type { Metadata } from "next"
import { ShieldCheck, Wrench } from "lucide-react"
import { DEVELOPER_TOOLS, getToolCategories } from "@/lib/tools-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ToolsListClient from "@/app/components/tools/ToolsListClient"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: `${DEVELOPER_TOOLS.length} Free Online Finance, Developer & AI Tools`,
  description:
    "Interactive 100% client-side utilities built by Praful Gupta: India Salary & Tax Calculator, SIP Wealth Calculator, GST Invoice Maker, Loan EMI & FOIR, JSON to TypeScript/Kotlin, Play Store Privacy Generator, WhatsApp QR Maker, Expo Config, JWT Decoder & more.",
  path: "/tools",
  keywords: [
    "developer tools online",
    "in hand salary calculator India",
    "SIP calculator",
    "GST invoice generator",
    "JSON to TypeScript Kotlin",
    "Play Store privacy policy generator",
    "WhatsApp QR code generator",
  ],
})

export default function ToolsIndexPage() {
  const categories = getToolCategories()

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Finance, Developer & AI Engineering Tools Suite (${DEVELOPER_TOOLS.length} Tools)`,
    url: `${siteUrl}/tools`,
    description:
      "Privacy-first interactive utilities running 100% inside your browser for developers, freelancers, and salaried professionals.",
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
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-4">
            <Wrench size={14} />
            <span>{DEVELOPER_TOOLS.length} Free Interactive Browser Utilities</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Free Finance, AI &amp;{" "}
            <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-600 bg-clip-text text-transparent">
              Developer Tools
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            Fast, zero-login utilities for Indian salaried professionals, freelancers, and React Native / Android / Next.js developers. Everything runs strictly in your browser—nothing you paste leaves your device.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <ShieldCheck size={15} className="text-emerald-500" />
            <span>100% Client-Side Execution • Zero Server Uploads • Bookmark Friendly</span>
          </div>
        </div>

        <ToolsListClient tools={DEVELOPER_TOOLS} categories={categories} />
      </div>
      <SponsoredAdSection />
    </main>
  )
}
