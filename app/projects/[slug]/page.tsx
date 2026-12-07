import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Lightbulb,
  Play,
  ShieldAlert,
  Smartphone,
  TrendingUp,
} from "lucide-react"
import { ALL_PROJECTS } from "@/lib/projects-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ProjectLogo from "@/app/components/ProjectLogo"
import ProjectMockupPreview from "@/app/components/ProjectMockupPreview"
import ShareButtons from "@/app/components/ShareButtons"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export function generateStaticParams() {
  return ALL_PROJECTS.map((project) => ({
    slug: project.id,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = ALL_PROJECTS.find((p) => p.id === slug)

  if (!project) {
    return buildPageMetadata({
      title: "Case Study Not Found",
      description: "The requested project case study could not be found.",
      path: "/projects",
    })
  }

  return buildPageMetadata({
    title: `${project.name} — Engineering Case Study`,
    description: `${project.description} Architecture, problem solved, and technical outcomes by Praful Gupta.`,
    path: `/projects/${project.id}`,
    keywords: [project.name, ...project.technologies, project.company],
  })
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = ALL_PROJECTS.find((p) => p.id === slug)

  if (!project) {
    notFound()
  }

  const otherProjects = ALL_PROJECTS.filter((p) => p.id !== project.id).slice(0, 3)

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    applicationCategory: project.category === "mobile" ? "MobileApplication" : "WebApplication",
    description: project.description,
    url: project.playStoreUrl || project.appStoreUrl || project.webUrl || `${siteUrl}/projects/${project.id}`,
    author: {
      "@type": "Person",
      name: "Praful Gupta",
      url: `${siteUrl}/about`,
    },
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/projects" className="hover:text-blue-600 dark:hover:text-blue-400">
                Projects
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 dark:text-slate-200 font-medium">{project.name}</li>
          </ol>
        </nav>

        <header className={`rounded-3xl p-6 sm:p-10 bg-slate-900 bg-gradient-to-br ${project.gradient} text-white shadow-xl mb-10`}>
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/20 text-xs font-bold uppercase tracking-wider">
              {project.badge}
            </span>
            <span className="px-3 py-1 rounded-full bg-black/25 border border-white/25 text-xs font-semibold">
              {project.status} {project.rating ? `• ${project.rating}` : ""}
            </span>
          </div>

          <div className="flex items-start gap-4 mb-4">
            <ProjectLogo project={project} size="lg" />
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
                {project.name}
              </h1>
              <p className="text-xs sm:text-sm text-white/85">
                {project.company} {project.period ? `• ${project.period}` : ""}
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-white/95 leading-relaxed mb-6">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.playStoreUrl && (
              <a
                href={project.playStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-transform"
              >
                <Play size={14} className="fill-slate-900" />
                <span>View on Google Play</span>
              </a>
            )}
            {project.appStoreUrl && (
              <a
                href={project.appStoreUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-950/90 hover:bg-black border border-white/25 text-white font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-transform"
              >
                <Smartphone size={14} />
                <span>View on App Store</span>
              </a>
            )}
            {project.webUrl && (
              <a
                href={project.webUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 font-bold text-xs sm:text-sm shadow-md hover:scale-105 transition-transform"
              >
                <span>Visit Live Platform</span>
                <ArrowUpRight size={15} />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/30 hover:bg-black/45 border border-white/25 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <Github size={15} />
                <span>Source Repository</span>
              </a>
            )}
          </div>
        </header>

        <ProjectMockupPreview project={project} />

        <div className="mb-8">
          <ShareButtons
            title={`${project.name} Case Study`}
            path={`/projects/${project.id}`}
            shareText={`Check out ${project.name} engineered by Praful Gupta:`}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <ShieldAlert size={18} className="text-amber-500" />
              Engineering Problem
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.problem}
            </p>
          </section>

          <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <Lightbulb size={18} className="text-emerald-500" />
              Solution Implemented
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {project.solution}
            </p>
          </section>
        </div>

        <section className="mb-10 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/40 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <Cpu size={20} className="text-blue-500" />
            System Architecture &amp; Technical Highlights
          </h2>
          <ul className="space-y-3 mb-6">
            {project.architecture.map((arch, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 size={17} className="text-blue-500 flex-shrink-0 mt-0.5" />
                <span>{arch}</span>
              </li>
            ))}
          </ul>

          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            Production Technology Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mb-12 rounded-3xl border border-emerald-200/80 dark:border-emerald-800/50 bg-emerald-50/50 dark:bg-emerald-950/20 p-6 sm:p-8">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <TrendingUp size={20} className="text-emerald-600 dark:text-emerald-400" />
            Measurable Impact &amp; Deliverables
          </h2>
          <ul className="space-y-2.5">
            {project.impact.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300"
              >
                <CheckCircle2 size={17} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-wrap items-center justify-between gap-4 py-6 border-y border-slate-200 dark:border-slate-800 mb-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
          >
            <ArrowLeft size={16} />
            <span>Back to All Projects</span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors"
          >
            <span>Build Something Similar</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <section>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-5">
            More Engineering Case Studies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.id}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 hover:border-blue-500/50 transition-colors"
              >
                <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                  {item.badge}
                </span>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1 mb-2">
                  {item.name}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {item.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
