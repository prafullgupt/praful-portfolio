"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ALL_PROJECTS, type ProjectItem } from "@/lib/projects-data"
import ProjectLogo from "@/app/components/ProjectLogo"
import { Project3DCard, ProjectSpecsModal } from "@/app/components/ProjectCard"
import {
  Globe,
  Bot,
  Sparkles,
  Github,
  Play,
  ArrowUpRight,
  ArrowRight,
  Flame,
  Layers,
} from "lucide-react"

const HOME_FEATURED_IDS = [
  "creditmitra-fintech",
  "calmate-ai",
  "ayuryog-wellness",
  "fastmate-ai",
  "ketobalanced",
  "ondot-card-control",
] as const

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const featuredProjects = HOME_FEATURED_IDS.map((id) =>
    ALL_PROJECTS.find((p) => p.id === id)
  ).filter((p): p is ProjectItem => Boolean(p))
  const flagshipMobile = ALL_PROJECTS.find((p) => p.id === "calmate-ai")
  const flagshipWeb = ALL_PROJECTS.find((p) => p.id === "ayuryog-wellness")

  return (
    <section
      id="projects"
      className="py-14 sm:py-28 bg-slate-50 dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden"
    >
      {/* 3D Geometric Mesh Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, #6366f1 1.2px, transparent 0)",
            backgroundSize: "48px 48px",
          }}
        />
      </div>

      {/* Floating 3D Ambient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 left-1/4 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/15 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-20"
        >
          <motion.div
            initial={false}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200/80 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-xs sm:text-sm font-bold mb-4 shadow-sm"
          >
            <Sparkles size={14} className="text-blue-500 animate-spin-slow" />
            <span>Proven Production Track Record</span>
          </motion.div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Engineering Projects
            </span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-blue-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <div className="h-0.5 w-24 bg-gradient-to-r from-blue-500/60 via-purple-500/60 to-blue-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-purple-500/60" />
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Production-grade FinTech &amp; banking card-control apps, React Native &amp; Flutter (Android/iOS) mobile products, enterprise ERP/CRM systems, and Next.js web platforms built over 8+ years of engineering leadership.
          </p>
        </motion.div>

        {/* PART 1: 3D DUAL FLAGSHIP SPOTLIGHT (TOP HERO CARDS) */}
        <div className="mb-10 sm:mb-16">
          <div className="flex items-center gap-2 mb-6 px-1">
            <Flame className="w-5 h-5 text-amber-500" />
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              Flagship Production Innovations
            </h3>
            <span className="ml-auto text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
              High-Impact Releases
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            {flagshipMobile && (
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl p-6 sm:p-8 bg-slate-900 bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950 border border-emerald-500/30 shadow-2xl shadow-emerald-500/10 overflow-hidden text-white flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                      <Bot size={13} />
                      AI Flagship Mobile App
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      Google Play Store
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <ProjectLogo project={flagshipMobile} size="lg" />
                    <div className="min-w-0">
                      <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                        {flagshipMobile.name}
                      </h4>
                      <p className="text-xs text-emerald-200/80 font-medium mt-0.5">
                        {flagshipMobile.company} {flagshipMobile.period && `• ${flagshipMobile.period}`}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {flagshipMobile.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[11px] text-slate-400">AI Vision Engine</p>
                      <p className="text-sm sm:text-base font-bold text-emerald-400">Instant Food Scan</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[11px] text-slate-400">Play Store Rating</p>
                      <p className="text-sm sm:text-base font-bold text-amber-400">4.8 ★ Highly Rated</p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {flagshipMobile.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {flagshipMobile.playStoreUrl && (
                    <a
                      href={flagshipMobile.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-emerald-500/25 transition-transform hover:scale-105 active:scale-95"
                    >
                      <Play size={14} className="fill-white" />
                      <span>Explore on Play Store</span>
                    </a>
                  )}
                </div>
              </motion.div>
            )}

            {flagshipWeb && (
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl p-6 sm:p-8 bg-slate-900 bg-gradient-to-br from-purple-950/80 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl shadow-purple-500/10 overflow-hidden text-white flex flex-col justify-between"
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs font-bold border border-purple-500/30">
                      <Globe size={13} />
                      Next.js 14 Web Platform
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-400">
                      <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
                      Live Production
                    </span>
                  </div>

                  <div className="flex items-center gap-4 mb-3">
                    <ProjectLogo project={flagshipWeb} size="lg" />
                    <div className="min-w-0">
                      <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                        {flagshipWeb.name}
                      </h4>
                      <p className="text-xs text-purple-200/80 font-medium mt-0.5">
                        {flagshipWeb.company} {flagshipWeb.period && `• ${flagshipWeb.period}`}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                    {flagshipWeb.description}
                  </p>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[11px] text-slate-400">Architecture</p>
                      <p className="text-sm sm:text-base font-bold text-purple-300">Next.js 14 App Router</p>
                    </div>
                    <div className="p-3 rounded-2xl bg-white/5 border border-white/10">
                      <p className="text-[11px] text-slate-400">SEO &amp; Speed</p>
                      <p className="text-sm sm:text-base font-bold text-emerald-400">Sub-Second TTFB</p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {flagshipWeb.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    {flagshipWeb.githubUrl && (
                      <a
                        href={flagshipWeb.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                        title="GitHub Repository"
                      >
                        <Github size={16} />
                      </a>
                    )}
                    {flagshipWeb.webUrl && (
                      <a
                        href={flagshipWeb.webUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white text-xs sm:text-sm font-bold shadow-lg shadow-purple-500/25 transition-transform hover:scale-105 active:scale-95"
                      >
                        <span>Visit Website</span>
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* PART 2: TOP 6 FEATURED PROJECTS */}
        <div>
          <div className="flex items-center justify-between mb-4 px-1">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <Layers size={14} className="text-blue-500" />
              Top {featuredProjects.length} Highlighted Projects
            </span>
            <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 md:hidden">
              Swipe cards →
            </span>
          </div>

          <div className="flex overflow-x-auto overscroll-x-contain snap-x snap-proximity gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8 scrollbar-none">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="w-[84vw] max-w-[340px] md:w-auto md:max-w-none snap-start flex-shrink-0"
              >
                <Project3DCard
                  project={project}
                  onOpenDetails={(p) => setSelectedProject(p)}
                />
              </div>
            ))}
          </div>

          {/* See More -> Opens Full Filterable /projects Page */}
          <div className="mt-10 sm:mt-12 flex flex-col items-center justify-center gap-3 text-center">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white text-sm sm:text-base font-extrabold shadow-xl shadow-blue-500/25 transition-all hover:scale-[1.03] active:scale-[0.98]"
            >
              <Layers size={18} />
              <span>See More Projects ({ALL_PROJECTS.length} Total)</span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filter by Personal Projects, Mobile Apps, Web Platforms &amp; Enterprise Systems on the Projects page
            </p>
          </div>
        </div>
      </div>

      <ProjectSpecsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
