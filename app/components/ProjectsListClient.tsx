"use client"

import { useState } from "react"
import type { ProjectItem } from "@/lib/projects-data"
import { Project3DCard, ProjectSpecsModal } from "@/app/components/ProjectCard"
import {
  Code2,
  Globe,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  X,
} from "lucide-react"

interface ProjectsListClientProps {
  projects: ProjectItem[]
}

type FilterTab = "all" | "personal" | "mobile" | "web" | "enterprise"

export default function ProjectsListClient({ projects }: ProjectsListClientProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("all")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null)

  const filteredProjects = projects.filter((p) => {
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "personal"
        ? p.company === "Personal Project"
        : p.category === activeTab)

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

  const filterTabs = [
    { key: "all" as const, label: "All Projects", count: projects.length, icon: Layers },
    {
      key: "personal" as const,
      label: "Personal Projects",
      count: projects.filter((p) => p.company === "Personal Project").length,
      icon: Code2,
    },
    {
      key: "mobile" as const,
      label: "Mobile Apps",
      count: projects.filter((p) => p.category === "mobile").length,
      icon: Smartphone,
    },
    {
      key: "web" as const,
      label: "Web Platforms",
      count: projects.filter((p) => p.category === "web").length,
      icon: Globe,
    },
    {
      key: "enterprise" as const,
      label: "Enterprise Systems",
      count: projects.filter((p) => p.category === "enterprise").length,
      icon: ShieldCheck,
    },
  ]

  return (
    <div className="space-y-8">
      {/* Category Filters (Top Row) & Real-Time Search Bar (Bottom Row) */}
      <div className="bg-slate-50/90 dark:bg-slate-800/90 rounded-3xl p-4 sm:p-6 border border-slate-200/80 dark:border-slate-700 shadow-lg shadow-slate-200/40 dark:shadow-none space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto overscroll-x-contain md:overflow-visible md:flex-wrap pb-1 md:pb-0 scrollbar-none">
          {filterTabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.key
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 flex-shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/25"
                    : "bg-white dark:bg-slate-900/70 text-slate-600 dark:text-slate-300 border border-slate-200/80 dark:border-slate-700 hover:border-blue-400"
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-300"
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:max-w-md flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search projects, stacks, tags..."
              aria-label="Search projects"
              className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear project search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X size={14} />
              </button>
            )}
          </div>

          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 whitespace-nowrap">
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </div>
      </div>

      {/* Filtered Project Grid */}
      {filteredProjects.length === 0 ? (
        <div className="text-center py-16 bg-slate-50/70 dark:bg-slate-800/40 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <Project3DCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      )}

      <ProjectSpecsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  )
}
