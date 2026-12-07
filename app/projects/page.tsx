import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, CheckCircle2, Github, Layers, Play, Sparkles } from "lucide-react"
import { ALL_PROJECTS } from "@/lib/projects-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ProjectLogo from "@/app/components/ProjectLogo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Production Projects & Architectural Case Studies",
  description:
    "Explore Praful Gupta's production mobile apps (CreditMitra, Calmate AI, FastMate AI, KetoBalanced, YogaRise, FastBetter, Next Door Hub) and web platforms (Ayuryog, Humble Info Tech, Enterprise CRM) with full architectural case studies.",
  path: "/projects",
  keywords: [
    "CreditMitra case study",
    "React Native case studies",
    "Calmate AI architecture",
    "Android production apps",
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
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/60 text-purple-600 dark:text-purple-400 text-xs font-bold mb-4">
            <Layers size={14} />
            <span>Production Engineering Portfolio</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Shipped Products &amp;{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Case Studies
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Detailed engineering breakdowns of live FinTech lending software, Google Play Store health applications, and full-stack Next.js platforms—covering the technical problems solved, architecture choices, and measurable product impact.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {ALL_PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`p-5 bg-slate-900 bg-gradient-to-br ${project.gradient} text-white`}>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 text-[11px] font-bold uppercase tracking-wide border border-white/20">
                      <Sparkles size={11} />
                      {project.badge}
                    </span>
                    {project.rating && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-black/35 text-amber-200 border border-amber-300/35">
                        {project.rating}
                      </span>
                    )}
                  </div>
                  <div className="flex items-start gap-3.5">
                    <ProjectLogo
                      project={project}
                      size="md"
                      className="group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg sm:text-xl font-extrabold leading-tight line-clamp-2">{project.name}</h2>
                      <p className="text-xs text-white/85 mt-1 truncate">
                        {project.company} {project.period ? `• ${project.period}` : ""}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5 mb-5">
                    {project.impact.slice(0, 2).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400"
                      >
                        <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-[11px] font-semibold text-slate-700 dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2">
                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Read Case Study</span>
                  <ArrowRight size={14} />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600"
                      aria-label={`${project.name} GitHub`}
                    >
                      <Github size={14} />
                    </a>
                  )}
                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold"
                    >
                      <Play size={11} className="fill-white" />
                      <span>Play Store</span>
                    </a>
                  )}
                  {project.webUrl && (
                    <a
                      href={project.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold"
                    >
                      <span>Live</span>
                      <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
