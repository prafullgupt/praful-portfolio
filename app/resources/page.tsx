import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, BookOpen, FolderDown, ShieldCheck } from "lucide-react"
import { ENGINEERING_RESOURCES } from "@/lib/resources-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ResourcesClient from "@/app/components/ResourcesClient"
import ShareButtons from "@/app/components/ShareButtons"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Free Developer Starter Kits, Checklists & AI Prompts",
  description:
    "Download free production templates, React Native & Expo starter blueprints, Google Play & App Store submission checklists, FinTech security playbooks, and `.cursorrules` packs by Praful Gupta.",
  path: "/resources",
  keywords: [
    "React Native Expo starter template",
    "Play Store release checklist PDF",
    "FinTech mobile security checklist",
    "cursorrules template React Native Next.js",
  ],
})

export default function ResourcesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Free Engineering Starter Kits, Checklists & Prompts",
    url: `${siteUrl}/resources`,
    description:
      "Production starter kits, app store release checklists, FinTech security playbooks, and AI engineering rules built from 8+ years of shipping live apps.",
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-xs font-bold mb-4">
            <FolderDown size={14} />
            <span>Free Engineering Value Packs</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Free Starter Kits,{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Checklists &amp; Prompts
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            Copy or download battle-tested mobile architecture blueprints, Play Store compliance checklists, FinTech security guidelines, and `.cursorrules` templates—zero sign-up required.
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <ShieldCheck size={15} className="text-emerald-500" />
              <span>Instant Copy &amp; Markdown Download • Free Forever</span>
            </div>
            <ShareButtons
              title="Free Developer Starter Kits & Checklists by Praful Gupta"
              path="/resources"
              compact
            />
          </div>
        </div>

        <ResourcesClient resources={ENGINEERING_RESOURCES} />

        <div className="mt-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <BookOpen size={19} className="text-blue-500" />
              Want Step-by-Step Walkthroughs?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-1">
              Read detailed production tutorials on React Native, FinTech security, and interview prep in the Engineering Blog.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold"
            >
              <span>Browse Blog Guides</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold"
            >
              <span>Need Custom Build?</span>
            </Link>
          </div>
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
