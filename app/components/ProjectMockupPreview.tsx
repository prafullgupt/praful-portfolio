import {
  Activity,
  Camera,
  CheckCircle2,
  Flame,
  IndianRupee,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react"
import type { ProjectItem } from "@/lib/projects-data"
import ProjectLogo from "@/app/components/ProjectLogo"

interface ProjectMockupPreviewProps {
  project: ProjectItem
}

export default function ProjectMockupPreview({ project }: ProjectMockupPreviewProps) {
  const isMobile = project.category === "mobile" || project.category === "enterprise"

  const renderScreenBody = () => {
    switch (project.id) {
      case "creditmitra-fintech":
        return (
          <div className="space-y-2.5 text-left">
            <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-3 text-white shadow">
              <div className="flex items-center justify-between text-[10px] opacity-85 mb-1">
                <span>Approved Credit Limit</span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-400/25 text-emerald-200 font-bold">
                  KYC Verified
                </span>
              </div>
              <p className="text-lg font-extrabold flex items-center gap-0.5">
                <IndianRupee size={15} /> 3,50,000
              </p>
              <p className="text-[10px] text-blue-100 mt-0.5">
                Instant Disbursal • Flexible 3–36 Mo EMI
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px]">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400">Monthly EMI</p>
                <p className="font-extrabold text-slate-900 dark:text-white text-xs">₹11,960</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <p className="text-slate-500 dark:text-slate-400">Session Health</p>
                <p className="font-extrabold text-emerald-600 dark:text-emerald-400 text-xs">99.9% Crash-Free</p>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 flex items-center justify-between text-[10px]">
              <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                <ShieldCheck size={12} /> e-Mandate Active
              </span>
              <span className="font-semibold text-slate-600 dark:text-slate-300">Auto-Repay</span>
            </div>
          </div>
        )

      case "calmate-ai":
        return (
          <div className="space-y-2.5 text-left">
            <div className="rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 p-3 text-white">
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="inline-flex items-center gap-1 font-bold">
                  <Camera size={11} /> AI Vision Scan
                </span>
                <span className="px-1.5 py-0.5 rounded bg-black/25 font-bold">1.8s Inference</span>
              </div>
              <p className="text-sm font-extrabold">Paneer Bowl + Multigrain</p>
              <p className="text-[11px] text-emerald-50">Detected 540 kcal • Confidence 96%</p>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Protein</p>
                <p className="font-extrabold text-blue-600 dark:text-blue-400">28g</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Carbs</p>
                <p className="font-extrabold text-amber-600 dark:text-amber-400">46g</p>
              </div>
              <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
                <p className="text-slate-500 dark:text-slate-400">Fats</p>
                <p className="font-extrabold text-emerald-600 dark:text-emerald-400">21g</p>
              </div>
            </div>
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-between text-[10px]">
              <span className="font-bold text-slate-700 dark:text-slate-200 flex items-center gap-1">
                <Flame size={12} className="text-orange-500" /> Daily Budget Left
              </span>
              <span className="font-extrabold text-emerald-600 dark:text-emerald-400">1,260 kcal</span>
            </div>
          </div>
        )

      case "fastmate-ai":
      case "fastbetter":
        return (
          <div className="space-y-2.5 text-left">
            <div className="rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 p-3 text-white text-center">
              <p className="text-[10px] uppercase tracking-wider text-purple-200 font-bold">
                16:8 Intermittent Fasting
              </p>
              <p className="text-xl font-black my-1">13h 42m</p>
              <p className="text-[10px] text-purple-100">Fat Burn Zone Active • 85% Complete</p>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-[10px] space-y-1">
              <p className="font-bold text-slate-800 dark:text-white flex items-center gap-1">
                <Sparkles size={11} className="text-purple-500" /> AI Metabolic Insight
              </p>
              <p className="text-slate-600 dark:text-slate-300">
                Hydration on track (2.4L). Window ends at 12:30 PM.
              </p>
            </div>
          </div>
        )

      default:
        return (
          <div className="space-y-2.5 text-left">
            <div className={`rounded-2xl bg-gradient-to-br ${project.gradient} p-3 text-white`}>
              <div className="flex items-center justify-between text-[10px] opacity-90 mb-1">
                <span className="font-bold uppercase">{project.badge}</span>
                <span>{project.rating || "Production"}</span>
              </div>
              <p className="text-sm font-extrabold line-clamp-1">{project.name}</p>
              <p className="text-[10px] text-white/85 mt-0.5">{project.status}</p>
            </div>
            <div className="space-y-1.5">
              {project.highlights.slice(0, 3).map((item, idx) => (
                <div
                  key={idx}
                  className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-start gap-1.5 text-[10px] text-slate-700 dark:text-slate-200"
                >
                  <CheckCircle2 size={12} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{item}</span>
                </div>
              ))}
            </div>
          </div>
        )
    }
  }

  return (
    <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 p-6 sm:p-8 mb-10">
      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* Left: Device Frame Visual UI Preview */}
        <div className="w-full lg:w-[340px] flex-shrink-0 flex justify-center">
          {isMobile ? (
            <div className="w-[270px] rounded-[34px] p-2.5 bg-slate-900 dark:bg-slate-950 border-[3px] border-slate-700 shadow-2xl">
              <div className="w-20 h-4 bg-slate-950 rounded-full mx-auto mb-2 flex items-center justify-center">
                <span className="w-8 h-1 rounded-full bg-slate-700" />
              </div>
              <div className="rounded-[24px] bg-white dark:bg-slate-900 p-3 border border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 dark:text-slate-400 mb-2.5">
                  <span className="inline-flex items-center gap-1.5 min-w-0">
                    <ProjectLogo project={project} size="xs" className="w-5 h-5 rounded-md shadow-none" />
                    <span className="truncate">{project.name.split(" - ")[0]}</span>
                  </span>
                  <span className="text-emerald-600 dark:text-emerald-400 flex-shrink-0">60 FPS</span>
                </div>
                {renderScreenBody()}
              </div>
              <div className="w-20 h-1 rounded-full bg-slate-700 mx-auto mt-2.5" />
            </div>
          ) : (
            <div className="w-full max-w-[340px] rounded-2xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
              <div className="px-3 py-2 bg-slate-200/80 dark:bg-slate-800 border-b border-slate-300 dark:border-slate-700 flex items-center gap-2">
                <div className="flex gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 px-2.5 py-0.5 rounded bg-white dark:bg-slate-900 text-[10px] font-mono text-slate-500 dark:text-slate-400 truncate flex items-center gap-1.5">
                  <ProjectLogo project={project} size="xs" className="w-4 h-4 rounded shadow-none" />
                  <span className="truncate">{project.webUrl ? project.webUrl.replace(/^https?:\/\//, "") : project.id}</span>
                </div>
              </div>
              <div className="p-3.5">{renderScreenBody()}</div>
            </div>
          )}
        </div>

        {/* Right: Architecture Blueprint & Production Telemetry */}
        <div className="flex-1 space-y-4 text-center lg:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400 text-xs font-bold">
            <Activity size={13} />
            <span>Interactive Product Blueprint</span>
          </div>

          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Live Flow &amp; Production Snapshot
          </h2>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Built for real-world scale at <strong>{project.company}</strong> with{" "}
            <strong>{project.technologies.slice(0, 4).join(", ")}</strong>. Every screen is
            engineered for responsive performance, resilient error handling, and clean state
            transitions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Deployment
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                <Layers size={13} className="text-blue-500" />
                {project.status}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Quality Benchmark
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center justify-center lg:justify-start gap-1">
                <TrendingUp size={13} />
                {project.rating || "Production Live"}
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Core Stack
              </p>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white mt-0.5 truncate">
                {project.technologies.slice(0, 2).join(" + ")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
