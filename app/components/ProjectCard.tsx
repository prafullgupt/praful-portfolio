"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import type { ProjectItem } from "@/lib/projects-data"
import ProjectLogo from "@/app/components/ProjectLogo"
import {
  Smartphone,
  Sparkles,
  Github,
  Play,
  ArrowUpRight,
  CheckCircle2,
  Info,
  X,
} from "lucide-react"

export function Project3DCard({
  project,
  onOpenDetails,
}: {
  project: ProjectItem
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

    const rotX = -((y - centerY) / centerY) * 10
    const rotY = ((x - centerX) / centerX) * 10

    setRotateX(rotX)
    setRotateY(rotY)
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.25,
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
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300 z-30 overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,${glare.opacity}), transparent 60%)`,
          }}
        />

        <div
          className="hidden lg:block absolute -inset-1 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-lg -z-10 pointer-events-none"
          style={{ background: project.glowColor }}
        />

        <div className="h-full bg-white dark:bg-slate-800/95 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 shadow-xl shadow-slate-200/50 dark:shadow-none flex flex-col justify-between overflow-hidden transition-shadow duration-300">
          <div
            className={`relative p-5 sm:p-6 bg-slate-900 bg-gradient-to-br ${project.gradient} text-white overflow-hidden`}
          >
            <div className="absolute inset-0 opacity-15 pointer-events-none">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 2px 2px, rgba(255,255,255,0.4) 1px, transparent 0)",
                  backgroundSize: "16px 16px",
                }}
              />
            </div>

            <div className="absolute -top-10 -right-10 w-28 h-28 bg-white/15 rounded-full blur-xl pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-24 h-24 bg-black/20 rounded-full blur-lg pointer-events-none" />

            <div className="relative z-10">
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
                    {project.company === "Personal Project" ? "Personal" : "Shipped"}
                  </span>
                )}
              </div>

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

          <div
            className="p-5 sm:p-6 flex-1 flex flex-col justify-between"
            style={{ transform: "translateZ(15px)" }}
          >
            <div>
              <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm leading-relaxed mb-4 line-clamp-3">
                {project.description}
              </p>

              <div className="space-y-1.5 mb-5">
                {project.highlights.slice(0, 2).map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400"
                  >
                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0" />
                    <span className="truncate">{item}</span>
                  </div>
                ))}
              </div>
            </div>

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

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 flex flex-wrap items-center justify-between gap-2">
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

                <div className="flex flex-wrap items-center justify-end gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={
                        !project.playStoreUrl && !project.appStoreUrl && !project.webUrl
                          ? "inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95"
                          : "p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors shadow-sm"
                      }
                      title="View GitHub Repository"
                    >
                      <Github size={15} />
                      {!project.playStoreUrl && !project.appStoreUrl && !project.webUrl && (
                        <span>GitHub Repo</span>
                      )}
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

                  {project.appStoreUrl && (
                    <a
                      href={project.appStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[36px] px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-black dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 text-xs font-bold shadow-md transition-all hover:scale-105 active:scale-95"
                    >
                      <Smartphone size={13} />
                      <span>App Store</span>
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

                  {!project.playStoreUrl &&
                    !project.appStoreUrl &&
                    !project.webUrl &&
                    !project.githubUrl && (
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

export function ProjectSpecsModal({
  project,
  onClose,
}: {
  project: ProjectItem | null
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-white dark:bg-slate-800 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-10"
          >
            <div
              className={`p-6 sm:p-8 bg-slate-900 bg-gradient-to-br ${project.gradient} text-white relative`}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close specifications"
                className="absolute top-5 right-5 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
              >
                <X size={18} />
              </button>

              <div className="inline-block px-3 py-1 rounded-full bg-black/25 text-xs font-bold uppercase tracking-wider mb-3">
                {project.badge}
              </div>
              <div className="flex items-center gap-4">
                <ProjectLogo project={project} size="md" />
                <div className="min-w-0">
                  <h3 className="text-xl sm:text-3xl font-extrabold leading-tight">
                    {project.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-1">
                    {project.company} {project.period && `• ${project.period}`}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                System Architecture &amp; Overview
              </h4>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mb-6">
                {project.description}
              </p>

              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                Key Technical Deliverables
              </h4>
              <div className="space-y-2.5 mb-6">
                {project.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                  >
                    <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-3">
                Production Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-semibold rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                >
                  Close Specs
                </button>

                <Link
                  href={`/projects/${project.id}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-slate-600 text-white text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  <span>Full Case Study</span>
                  <ArrowUpRight size={14} />
                </Link>

                {project.playStoreUrl && (
                  <a
                    href={project.playStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold shadow-md shadow-emerald-500/25 hover:scale-105 active:scale-95 transition-transform"
                  >
                    <Play size={13} className="fill-white" />
                    <span>Open on Google Play</span>
                  </a>
                )}

                {project.appStoreUrl && (
                  <a
                    href={project.appStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-transform"
                  >
                    <Smartphone size={13} />
                    <span>Open on App Store</span>
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 dark:bg-slate-700 text-white text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-transform"
                  >
                    <Github size={13} />
                    <span>GitHub Repo</span>
                  </a>
                )}

                {project.webUrl && (
                  <a
                    href={project.webUrl}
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
  )
}
