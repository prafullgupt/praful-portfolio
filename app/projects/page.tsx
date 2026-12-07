import type { Metadata } from "next"
import { Layers } from "lucide-react"
import { ALL_PROJECTS } from "@/lib/projects-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ProjectsListClient from "@/app/components/ProjectsListClient"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: `${ALL_PROJECTS.length} Production & Personal Projects — Mobile Apps, FinTech & Web Case Studies`,
  description:
    "Explore Praful Gupta's React Native, Flutter (Android & iOS), and native mobile apps (CreditMitra, Calmate AI, ONDOT CARD CONTROL, CardValet, SecurLOCK Equip, FastMate AI, KetoBalanced, YogaRise, Finnhub BTC Chart, MedCare Flutter) plus Next.js web & enterprise platforms (Ayuryog, 3D Arcade, 18 Dev Tools, Hospital Management System, Enterprise CRM).",
  path: "/projects",
  keywords: [
    "CreditMitra case study",
    "Ondot Card Control developer",
    "CardValet Android developer",
    "SecurLOCK Equip FinTech",
    "Flutter Android iOS project",
    "Hospital Management System Next.js",
    "React Native case studies",
    "Calmate AI architecture",
    "Next.js enterprise web projects",
  ],
})

export default function ProjectsPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Praful Gupta Engineering Case Studies",
    url: `${siteUrl}/projects`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: ALL_PROJECTS.map((project, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/projects/${project.id}`,
        name: project.name,
      })),
    },
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/60 text-purple-600 dark:text-purple-400 text-xs font-bold mb-4">
            <Layers size={14} />
            <span>{ALL_PROJECTS.length} Production &amp; Personal Projects</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Shipped Products &amp;{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Case Studies
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Explore all {ALL_PROJECTS.length} production and personal projects across FinTech lending &amp; banking card-control apps (CreditMitra, Ondot, CardValet, SecurLOCK), Google Play AI wellness apps, Flutter (Android &amp; iOS) &amp; React Native builds, Hospital ERP / Enterprise CRM systems, and full-stack Next.js web platforms—filter by category or search any tech stack.
          </p>
        </div>

        <ProjectsListClient projects={ALL_PROJECTS} />
      </div>

      <SponsoredAdSection />
    </main>
  )
}
