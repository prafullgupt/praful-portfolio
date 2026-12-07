"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme } from "@/app/context/ThemeContext"
import { ALL_PROJECTS, type ProjectItem } from "@/lib/projects-data"
import ProjectLogo from "@/app/components/ProjectLogo"
import {
  Smartphone,
  Globe,
  Bot,
  Sparkles,
  ExternalLink,
  Github,
  Play,
  ArrowUpRight,
  Search,
  CheckCircle2,
  ShieldCheck,
  Zap,
  Layers,
  Star,
  Info,
  X,
  Code2,
  SlidersHorizontal,
  Flame,
  Award
} from "lucide-react"

// Project data imported from @/lib/projects-data

// ============================================
// REAL 3D TILT PROJECT CARD WITH SPECULAR LIGHT
// ============================================
function Project3DCard({
  project,
  index,
  onOpenDetails
}: {
  project: ProjectItem
  index: number
  onOpenDetails: (p: ProjectItem) => void
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [rotateX, setRotateX] = useState(0)
  const [rotateY, setRotateY] = useState(0)
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 })

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Real physics 3D angle calculation
    const rotX = -((y - centerY) / centerY) * 10
    const rotY = ((x - centerX) / centerX) * 10

    setRotateX(rotX)
    setRotateY(rotY)
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25
    })
  }

  const handleMouseLeave = () => {
    setRotateX(0)
    setRotateY(0)
    setGlare((prev) => ({ ...prev, opacity: 0 }))
  }

  return (
    <div className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          perspective: 1200,
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.18s ease-out",
        }}
        className="relative h-full rounded-3xl group will-change-transform"
      >
        {/* Dynamic 3D Specular Light Glare */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300 z-30 overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 60%)`
          }}
        />

        {/* Ambient Colored Glow on Hover */}
        <div
          className="hidden lg:block absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg -z-10 pointer-events-none"
          style={{ background: project.glowColor }}
        />

        {/* Card Main Body */}
        <div
          className="h-full bg-white dark:bg-slate-800/95 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col justify-between overflow-hidden transition-shadow duration-300"
        >
          {/* Top 3D Header Window Frame */}
          <div
            className={`relative p-5 sm:p-6 bg-slate-900 bg-gradient-to-br ${project.gradient} text-white overflow-hidden`}
          >
            {/* Geometric Pattern Overlay */}
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)`,
                  backgroundSize: '16px 16px'
                }}
              />
            </div>

            {/* Ambient Orbs */}
            <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/15 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-black/20 rounded-full blur-lg pointer-events-none" />

            <div className="relative z-10">
              {/* Upper Bar: Badge + Live Status */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/30 text-[11px] font-bold tracking-wide uppercase text-white border border-white/20">
                  <Sparkles size={11} className="text-amber-300" />
                  {project.badge}
                </span>

                {project.isLive ? (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 text-emerald-200 text-[10px] font-extrabold border border-emerald-400/40">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    LIVE
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/30 text-white/95 text-[10px] font-bold border border-white/25">
                    Enterprise
                  </span>
                )}
              </div>

              {/* Title & App Logo */}
              <div className="flex items-start gap-3.5">
                <ProjectLogo
                  project={project}
                  size="md"
                  className="group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight truncate">
                      {project.name}
                    </h3>
                    {project.rating && (
                      <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-black/35 text-amber-200 border border-amber-300/35 flex-shrink-0">
                        {project.rating}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/80 font-medium mt-1 truncate">
                    {project.company} {project.period && `• ${project.period}`}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Card Middle: Description & Highlights */}
          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between" style={{ transform: "translateZ(15px)" }}>
            <div>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              {/* Key Bullet Highlights */}
              <div className="space-y-1.5 mb-5">
                {project.highlights.slice(0, 2).map((item, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack Pills */}
            <div style={{ transform: "translateZ(25px)" }}>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {project.technologies.slice(0, 4).map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[11px] font-semibold rounded-lg bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 border border-slate-200/50 dark:border-slate-600/40"
                  >
                    {tech}
                  </span>
                ))}
                {project.technologies.length > 4 && (
                  <span className="px-2 py-1 text-[10px] font-bold rounded-lg bg-slate-100/70 dark:bg-slate-700/40 text-slate-400 dark:text-slate-400">
                    +{project.technologies.length - 4}
                  </span>
                )}
              </div>

              {/* Bottom Action Bar */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onOpenDetails(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors py-1.5 px-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700/50"
                  >
                    <Info size={14} />
                    <span>Quick Specs</span>
                  </button>
                  <Link
                    href={`/projects/${project.id}`}
                    className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline px-1.5"
                  >
                    Case Study
                  </Link>
                </div>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors shadow-sm"
                      title="View GitHub Repository"
                    >
                      <Github size={15} />
                    </a>
                  )}

                  {project.playStoreUrl && (
                    <a
                      href={project.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white text-xs font-bold shadow-md shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95"
                    >
                      <Play size={12} className="fill-white" />
                      <span>Play Store</span>
                    </a>
                  )}

                  {project.webUrl && (
                    <a
                      href={project.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:scale-105 active:scale-95"
                    >
                      <span>Live Site</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {!project.playStoreUrl && !project.webUrl && (
                    <span className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-700 text-slate-400 dark:text-slate-400">
                      Private Enterprise
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ============================================
// MAIN FEATURED PROJECTS SECTION COMPONENT
// ============================================
export default function Projects() {
  const { darkMode } = useTheme()
  const [activeTab, setActiveTab] = useState<"all" | "mobile" | "web" | "enterprise">("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  // Filter projects by category and search query
  const filteredProjects = ALL_PROJECTS.filter((p) => {
    const matchesTab = activeTab === "all" || p.category === activeTab
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      q === "" ||
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.company.toLowerCase().includes(q) ||
      p.badge.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q))

    return matchesTab && matchesSearch
  })

  const flagshipMobile = ALL_PROJECTS.find((p) => p.id === "calmate-ai")
  const flagshipWeb = ALL_PROJECTS.find((p) => p.id === "ayuryog-wellness")

  return (
    <section id="projects" className="py-14 sm:py-28 bg-slate-50 dark:bg-gray-900 transition-colors duration-500 relative overflow-hidden">
      {/* 3D Geometric Mesh Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1.2px, transparent 0)`,
            backgroundSize: '48px 48px'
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
            Featured <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">Engineering Projects</span>
          </h2>

          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-0.5 w-12 bg-gradient-to-r from-transparent to-blue-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
            <div className="h-0.5 w-24 bg-gradient-to-r from-blue-500/60 via-purple-500/60 to-blue-500/60" />
            <div className="w-2.5 h-2.5 rounded-full bg-purple-500" />
            <div className="h-0.5 w-12 bg-gradient-to-l from-transparent to-purple-500/60" />
          </div>

          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Production-grade mobile apps on Google Play, high-traffic SSR web platforms, and enterprise solutions architected over 8+ years of engineering leadership.
          </p>
        </motion.div>

        {/* ========================================================
            PART 1: 3D DUAL FLAGSHIP SPOTLIGHT (TOP HERO CARDS)
        ======================================================== */}
        <div className="mb-10 sm:mb-18">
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
            {/* Flagship 1: Calmate AI */}
            {flagshipMobile && (
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl p-6 sm:p-8 bg-slate-900 bg-gradient-to-br from-emerald-950/80 via-slate-900 to-slate-950 border border-emerald-500/30 shadow-2xl shadow-emerald-500/10 overflow-hidden text-white flex flex-col justify-between"
              >
                {/* 3D Ambient Glow Sphere */}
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
                      <span key={tech} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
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

            {/* Flagship 2: Ayuryog Wellness Platform */}
            {flagshipWeb && (
              <motion.div
                initial={false}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative rounded-3xl p-6 sm:p-8 bg-slate-900 bg-gradient-to-br from-purple-950/80 via-slate-900 to-slate-950 border border-purple-500/30 shadow-2xl shadow-purple-500/10 overflow-hidden text-white flex flex-col justify-between"
              >
                {/* 3D Ambient Glow Sphere */}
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
                      <p className="text-[11px] text-slate-400">SEO & Speed</p>
                      <p className="text-sm sm:text-base font-bold text-emerald-400">Sub-Second TTFB</p>
                    </div>
                  </div>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {flagshipWeb.technologies.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-white/10 text-slate-200">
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

        {/* ========================================================
            PART 2: INTERACTIVE CONTROLS (SEARCH & CATEGORY TABS)
        ======================================================== */}
        <div className="bg-white/95 dark:bg-slate-800/95 rounded-3xl p-4 sm:p-8 border border-slate-200/80 dark:border-slate-700 shadow-xl shadow-slate-200/40 dark:shadow-none mb-6 sm:mb-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            
            {/* Category Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain w-full lg:w-auto pb-2 lg:pb-0 scrollbar-none">
              {[
                { key: "all", label: "All Projects", count: ALL_PROJECTS.length, icon: Layers },
                { key: "mobile", label: "AI & Mobile Apps", count: ALL_PROJECTS.filter((p) => p.category === "mobile").length, icon: Smartphone },
                { key: "web", label: "Web Platforms", count: ALL_PROJECTS.filter((p) => p.category === "web").length, icon: Globe },
                { key: "enterprise", label: "Enterprise Systems", count: ALL_PROJECTS.filter((p) => p.category === "enterprise").length, icon: ShieldCheck }
              ].map((tab) => {
                const Icon = tab.icon
                const isActive = activeTab === tab.key
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key as any)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex-shrink-0 cursor-pointer ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25 scale-[1.02]"
                        : "bg-slate-100 dark:bg-slate-700/60 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    }`}
                  >
                    <Icon size={14} />
                    <span>{tab.label}</span>
                    <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isActive ? "bg-white/20 text-white" : "bg-slate-200 dark:bg-slate-600 text-slate-500 dark:text-slate-400"
                    }`}>
                      {tab.count}
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Instant Real-Time Search Box */}
            <div className="relative w-full lg:w-72 flex-shrink-0">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects, stacks, tags..."
                className="w-full pl-9 pr-8 py-2 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ========================================================
            PART 3: 3D PROJECT GRID
        ======================================================== */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-white/50 dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <p className="text-slate-500 dark:text-slate-400 text-sm">
              No projects found matching &ldquo;{searchQuery}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("")
                setActiveTab("all")
              }}
              className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-center justify-between mb-3 px-1 md:hidden">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {filteredProjects.length} Projects
              </span>
              <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                Swipe cards →
              </span>
            </div>
            <div className="flex overflow-x-auto overscroll-x-contain snap-x snap-proximity gap-4 pb-3 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 lg:gap-8 scrollbar-none">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className="w-[84vw] max-w-[340px] md:w-auto md:max-w-none snap-start flex-shrink-0"
                >
                  <Project3DCard
                    project={project}
                    index={index}
                    onOpenDetails={(p) => setSelectedProject(p)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ========================================================
          PART 4: INTERACTIVE 3D SPECIFICATION MODAL
      ======================================================== */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-10"
            >
              {/* Header */}
              <div className={`p-6 sm:p-8 bg-slate-900 bg-gradient-to-br ${selectedProject.gradient} text-white relative`}>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-5 right-5 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
                >
                  <X size={18} />
                </button>

                <div className="inline-block px-3 py-1 rounded-full bg-black/25 text-xs font-bold uppercase tracking-wider mb-3">
                  {selectedProject.badge}
                </div>
                <div className="flex items-center gap-4">
                  <ProjectLogo project={selectedProject} size="md" />
                  <div className="min-w-0">
                    <h3 className="text-xl sm:text-3xl font-extrabold leading-tight">{selectedProject.name}</h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-1">
                      {selectedProject.company} {selectedProject.period && `• ${selectedProject.period}`}
                    </p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                  System Architecture & Overview
                </h4>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                  Key Technical Deliverables
                </h4>
                <div className="space-y-2.5 mb-6">
                  {selectedProject.highlights.map((h, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>

                <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                  Production Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2 mb-8">
                  {selectedProject.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Modal Footer Actions */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                  >
                    Close Specs
                  </button>

                  <Link
                    href={`/projects/${selectedProject.id}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-600 text-white text-xs font-bold hover:opacity-90 transition-opacity"
                  >
                    <span>Full Case Study</span>
                    <ArrowUpRight size={14} />
                  </Link>

                  {selectedProject.playStoreUrl && (
                    <a
                      href={selectedProject.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-transform"
                    >
                      <Play size={13} className="fill-white" />
                      <span>Open on Google Play</span>
                    </a>
                  )}

                  {selectedProject.webUrl && (
                    <a
                      href={selectedProject.webUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-blue-500/25 hover:scale-105 active:scale-95 transition-transform"
                    >
                      <span>Visit Live Platform</span>
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
