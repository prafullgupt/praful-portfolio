"use client"

import React, { useState, useRef } from "react"
import { motion } from "framer-motion"
import {
  Box,
  Cpu,
  Globe,
  Layers,
  Lock,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
  type LucideIcon,
} from "lucide-react"
import { useTheme } from "@/app/context/ThemeContext"

interface CubeFaceConfig {
  id: string
  label: string
  short: string
  metric: string
  icon: LucideIcon
  gradient: string
  borderLight: string
  transform: string
  targetRot: { x: number; y: number }
}

interface StackPreset {
  id: string
  tabLabel: string
  appName: string
  subtitle: string
  badge: string
  accentGradient: string
  screenBgLight: string
  screenBgDark: string
  fpsOrScore: string
  statusText: string
  cards: { title: string; value: string; accent: string }[]
  topBadge: string
}

const CUBE_FACES: CubeFaceConfig[] = [
  {
    id: "front",
    label: "React Native",
    short: "RN + Fabric",
    metric: "60 FPS Native",
    icon: Smartphone,
    gradient: "from-blue-600 to-cyan-500",
    borderLight: "border-blue-400/50",
    transform: "rotateY(0deg) translateZ(76px)",
    targetRot: { x: -16, y: 24 },
  },
  {
    id: "right",
    label: "Android Kotlin",
    short: "Clean MVVM",
    metric: "99.9% Crash-Free",
    icon: Cpu,
    gradient: "from-emerald-500 to-teal-600",
    borderLight: "border-emerald-400/50",
    transform: "rotateY(90deg) translateZ(76px)",
    targetRot: { x: -16, y: -66 },
  },
  {
    id: "back",
    label: "Next.js 15",
    short: "SSR & Edge",
    metric: "100 Core Vitals",
    icon: Globe,
    gradient: "from-indigo-600 to-purple-600",
    borderLight: "border-indigo-400/50",
    transform: "rotateY(180deg) translateZ(76px)",
    targetRot: { x: -16, y: -156 },
  },
  {
    id: "left",
    label: "AI Vision",
    short: "Multimodal",
    metric: "< 1.4s Scan",
    icon: Sparkles,
    gradient: "from-amber-500 to-orange-600",
    borderLight: "border-amber-400/50",
    transform: "rotateY(-90deg) translateZ(76px)",
    targetRot: { x: -16, y: 114 },
  },
  {
    id: "top",
    label: "FinTech Security",
    short: "TLS + KYC",
    metric: "RBI Compliant",
    icon: ShieldCheck,
    gradient: "from-rose-500 to-pink-600",
    borderLight: "border-rose-400/50",
    transform: "rotateX(90deg) translateZ(76px)",
    targetRot: { x: -78, y: 15 },
  },
  {
    id: "bottom",
    label: "iOS & Expo",
    short: "EAS & Swift",
    metric: "Zero Rejection",
    icon: Zap,
    gradient: "from-violet-600 to-fuchsia-600",
    borderLight: "border-violet-400/50",
    transform: "rotateX(-90deg) translateZ(76px)",
    targetRot: { x: 76, y: 15 },
  },
]

const STACK_PRESETS: StackPreset[] = [
  {
    id: "creditmitra",
    tabLabel: "FinTech Mobile",
    appName: "CreditMitra Core",
    subtitle: "Instant KYC & Loan Engine",
    badge: "FINTECH ENGINE",
    accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
    screenBgLight: "from-slate-50 to-blue-50/70",
    screenBgDark: "from-slate-950 via-slate-900 to-indigo-950/80",
    fpsOrScore: "99.94% Stable",
    statusText: "SSL Pinning Active",
    cards: [
      { title: "Disbursal Pipeline", value: "Instant Digital KYC", accent: "text-emerald-600 dark:text-emerald-400" },
      { title: "UI Frame Pacing", value: "60.0 FPS Reanimated", accent: "text-blue-600 dark:text-cyan-400" },
    ],
    topBadge: "Zero-Tamper Runtime",
  },
  {
    id: "calmate",
    tabLabel: "AI Vision App",
    appName: "Calmate AI Vision",
    subtitle: "Multimodal Macro Scanner",
    badge: "AI NUTRITION",
    accentGradient: "from-emerald-500 via-teal-600 to-cyan-600",
    screenBgLight: "from-slate-50 to-emerald-50/70",
    screenBgDark: "from-slate-950 via-slate-900 to-emerald-950/70",
    fpsOrScore: "4.8 ★ Play Store",
    statusText: "Vision Model Ready",
    cards: [
      { title: "Food Macro Inference", value: "1.2s Multi-Meal Parse", accent: "text-emerald-600 dark:text-emerald-400" },
      { title: "Local Offline Sync", value: "SQLite / MMKV Cache", accent: "text-purple-600 dark:text-purple-400" },
    ],
    topBadge: "Compressed 1080px Stream",
  },
  {
    id: "nextjs",
    tabLabel: "Next.js 15 Edge",
    appName: "Static + Edge Core",
    subtitle: "SEO Schema & Web Vitals",
    badge: "FULL-STACK WEB",
    accentGradient: "from-purple-600 via-indigo-600 to-blue-600",
    screenBgLight: "from-slate-50 to-purple-50/70",
    screenBgDark: "from-slate-950 via-slate-900 to-purple-950/70",
    fpsOrScore: "44 Static Routes",
    statusText: "LCP < 0.8s Export",
    cards: [
      { title: "Structured Data", value: "JSON-LD + Sitemap", accent: "text-indigo-600 dark:text-indigo-400" },
      { title: "Zero Server Cold Start", value: "Global CDN Pre-Built", accent: "text-emerald-600 dark:text-emerald-400" },
    ],
    topBadge: "Clean URLs Verified",
  },
]

function InteractiveTechCube({
  darkMode,
  activeFaceId,
  onSelectFace,
}: {
  darkMode: boolean
  activeFaceId: string
  onSelectFace: (face: CubeFaceConfig) => void
}) {
  const [rotation, setRotation] = useState({ x: -18, y: 28 })
  const [isDragging, setIsDragging] = useState(false)
  const [autoRotate, setAutoRotate] = useState(true)
  const dragStart = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null)

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoRotate(false)
    setIsDragging(true)
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      rx: rotation.x,
      ry: rotation.y,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStart.current) return
    const dx = e.clientX - dragStart.current.x
    const dy = e.clientY - dragStart.current.y
    setRotation({
      x: Math.max(-85, Math.min(85, dragStart.current.rx - dy * 0.45)),
      y: dragStart.current.ry + dx * 0.55,
    })
  }

  const handlePointerUp = () => {
    setIsDragging(false)
    dragStart.current = null
  }

  const selectPresetFace = (face: CubeFaceConfig) => {
    setAutoRotate(false)
    setRotation(face.targetRot)
    onSelectFace(face)
  }

  return (
    <div className="flex flex-col items-center">
      {/* 3D Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative w-full h-56 sm:h-64 flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y"
        style={{ perspective: "950px" }}
        aria-label="Interactive 3D Technology Stack Cube - drag to rotate"
      >
        {/* Ambient Ground Shadow Glow */}
        <div className="absolute bottom-3 w-36 h-8 rounded-full bg-blue-500/25 dark:bg-cyan-500/25 blur-xl pointer-events-none" />

        {/* Rotating 3D Cube Assembly */}
        <motion.div
          animate={
            autoRotate
              ? {
                  rotateX: [-18, -28, -12, -18],
                  rotateY: [25, 115, 205, 295, 385],
                }
              : {
                  rotateX: rotation.x,
                  rotateY: rotation.y,
                }
          }
          transition={
            autoRotate
              ? { duration: 18, repeat: Infinity, ease: "linear" }
              : isDragging
                ? { duration: 0 }
                : { type: "spring", stiffness: 180, damping: 20 }
          }
          style={{
            width: 152,
            height: 152,
            transformStyle: "preserve-3d",
            position: "relative",
          }}
        >
          {CUBE_FACES.map((face) => {
            const Icon = face.icon
            const isSelected = !autoRotate && activeFaceId === face.id
            return (
              <div
                key={face.id}
                style={{
                  transform: face.transform,
                  backfaceVisibility: "hidden",
                }}
                className={`absolute inset-0 rounded-2xl p-3.5 flex flex-col justify-between border backdrop-blur-xl transition-shadow ${
                  darkMode
                    ? "bg-slate-900/90 border-white/20 text-white shadow-[0_0_25px_rgba(56,189,248,0.18)]"
                    : `bg-white/95 ${face.borderLight} text-slate-900 shadow-lg shadow-slate-300/40`
                } ${isSelected ? "ring-2 ring-blue-500 dark:ring-cyan-400" : ""}`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`w-9 h-9 rounded-xl bg-gradient-to-br ${face.gradient} text-white flex items-center justify-center shadow-md`}
                  >
                    <Icon size={18} />
                  </div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {face.short}
                  </span>
                </div>

                <div>
                  <p className="text-sm font-extrabold leading-tight">{face.label}</p>
                  <p className="text-[11px] font-semibold text-blue-600 dark:text-cyan-400 mt-0.5">
                    {face.metric}
                  </p>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>

      {/* Tactile Quick Face Snap Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2">
        {CUBE_FACES.map((face) => {
          const isCurrent = !autoRotate && activeFaceId === face.id
          return (
            <button
              key={face.id}
              type="button"
              onClick={() => selectPresetFace(face)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                isCurrent
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-500/30"
                  : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
              }`}
            >
              {face.label}
            </button>
          )
        })}
        {!autoRotate && (
          <button
            type="button"
            onClick={() => setAutoRotate(true)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800"
            title="Resume 3D Auto Orbit"
          >
            <RotateCcw size={11} />
            <span>Auto Spin</span>
          </button>
        )}
      </div>
    </div>
  )
}

function ExplodedPhone3D({
  preset,
  exploded,
  darkMode,
}: {
  preset: StackPreset
  exploded: boolean
  darkMode: boolean
}) {
  const [tilt, setTilt] = useState({ x: 8, y: -14 })
  const stageRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const xPct = (e.clientX - rect.left) / rect.width - 0.5
    const yPct = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({
      x: -yPct * 22 + 6,
      y: xPct * 26 - 10,
    })
  }

  const handleMouseLeave = () => {
    setTilt({ x: 8, y: -14 })
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full py-4 sm:py-6 flex items-center justify-center"
      style={{ perspective: "1200px" }}
    >
      {/* 3D Rotated Chassis */}
      <motion.div
        animate={{
          rotateX: exploded ? 16 : tilt.x,
          rotateY: exploded ? -22 : tilt.y,
        }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-[245px] sm:w-[270px] rounded-[34px] p-2.5 bg-gradient-to-br from-slate-700 via-slate-900 to-slate-950 shadow-[20px_28px_50px_-12px_rgba(15,23,42,0.45)] dark:shadow-[20px_28px_60px_-10px_rgba(0,0,0,0.85)] border border-slate-600/80"
      >
        {/* Physical Side Rim Thickness Illusion Layer */}
        <div
          style={{ transform: "translateZ(-10px)" }}
          className="absolute inset-0 rounded-[34px] bg-gradient-to-br from-indigo-500/40 via-slate-800 to-slate-950 border border-slate-500/40 pointer-events-none"
        />

        {/* Layer 1 (Base Screen OS Shell) */}
        <div
          className={`relative rounded-[26px] p-4 min-h-[300px] flex flex-col justify-between bg-gradient-to-b ${
            darkMode ? preset.screenBgDark : preset.screenBgLight
          } border border-white/15`}
          style={{ transformStyle: "preserve-3d" }}
        >
          {/* Dynamic Island Notch */}
          <div className="mx-auto w-20 h-4 rounded-full bg-slate-950 flex items-center justify-end px-2 mb-3">
            <span className="w-2 h-2 rounded-full bg-indigo-400/70" />
          </div>

          {/* App Header */}
          <div className="mb-3">
            <span className="inline-block text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-blue-600/15 text-blue-700 dark:bg-cyan-500/15 dark:text-cyan-300 mb-1.5">
              {preset.badge}
            </span>
            <h4 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
              {preset.appName}
            </h4>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {preset.subtitle}
            </p>
          </div>

          {/* Layer 2 (Floating Middle Interactive Telemetry Cards) */}
          <motion.div
            animate={{ z: exploded ? 36 : 8 }}
            transition={{ type: "spring", stiffness: 220, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="space-y-2.5 my-2"
          >
            {preset.cards.map((card) => (
              <div
                key={card.title}
                className="p-3 rounded-2xl bg-white/95 dark:bg-slate-800/95 border border-slate-200/80 dark:border-slate-700 shadow-lg"
              >
                <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                  {card.title}
                </p>
                <p className={`text-xs font-extrabold mt-0.5 ${card.accent}`}>
                  {card.value}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Bottom Bar inside Phone Screen */}
          <div className="pt-2.5 mt-2 border-t border-slate-200/70 dark:border-slate-800 flex items-center justify-between text-[10px] font-bold">
            <span className="text-slate-600 dark:text-slate-300">{preset.fpsOrScore}</span>
            <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <Lock size={10} />
              {preset.statusText}
            </span>
          </div>
        </div>

        {/* Layer 3 (Top Levitated Floating 3D Status Pill) */}
        <motion.div
          animate={{
            z: exploded ? 72 : 24,
            y: exploded ? -12 : 0,
            x: exploded ? 10 : 0,
          }}
          transition={{ type: "spring", stiffness: 220, damping: 22 }}
          className={`absolute -top-3 -right-3 px-3 py-1.5 rounded-full bg-gradient-to-r ${preset.accentGradient} text-white text-[10px] font-extrabold shadow-xl border border-white/30 flex items-center gap-1.5`}
        >
          <Layers size={12} />
          <span>{preset.topBadge}</span>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function Engineering3DStage() {
  const { darkMode } = useTheme()
  const [selectedPresetId, setSelectedPresetId] = useState<string>(STACK_PRESETS[0].id)
  const [exploded, setExploded] = useState<boolean>(false)
  const [activeFace, setActiveFace] = useState<CubeFaceConfig>(CUBE_FACES[0])

  const activePreset = STACK_PRESETS.find((p) => p.id === selectedPresetId) || STACK_PRESETS[0]

  return (
    <section
      aria-label="Interactive 3D Architecture Studio"
      className="py-14 sm:py-24 bg-white dark:bg-gray-900 border-t border-slate-200/70 dark:border-slate-800/80 transition-colors relative overflow-hidden"
    >
      {/* 3D Perspective Cyber Floor */}
      <div className="absolute inset-x-0 bottom-0 h-64 pointer-events-none overflow-hidden opacity-25 dark:opacity-35">
        <div
          className="w-[160%] -ml-[30%] h-full"
          style={{
            backgroundImage: darkMode
              ? "linear-gradient(to right, rgba(56,189,248,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.35) 1px, transparent 1px)"
              : "linear-gradient(to right, rgba(99,102,241,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.22) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
            transform: "perspective(550px) rotateX(68deg)",
            maskImage: "linear-gradient(to top, black 20%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to top, black 20%, transparent 100%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/70 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 text-xs font-bold mb-3">
            <Box size={14} />
            <span>Interactive 3D Engineering Lab</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Explore Architecture in{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
              Real-Time 3D
            </span>
          </h2>
          <p className="text-xs sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mt-2 leading-relaxed">
            Drag the 3D tech cube with mouse or finger, snap to any engineering layer, or explode the 3D mobile runtime frame to inspect production layers.
          </p>
        </div>

        {/* 2-Card Interactive 3D Lab Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-stretch">
          {/* Card 1: Interactive 6-Faced 3D Stack Cube */}
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/85 dark:bg-slate-800/50 backdrop-blur-xl p-5 sm:p-7 shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-between">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  3D Tech Matrix Cube
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {activeFace.label} — {activeFace.short}
                </h3>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                Drag / Tap
              </span>
            </div>

            <InteractiveTechCube
              darkMode={darkMode}
              activeFaceId={activeFace.id}
              onSelectFace={(face) => setActiveFace(face)}
            />
          </div>

          {/* Card 2: Interactive 3D Exploded Mobile Device */}
          <div className="rounded-3xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/85 dark:bg-slate-800/50 backdrop-blur-xl p-5 sm:p-7 shadow-xl shadow-slate-200/40 dark:shadow-none flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex flex-wrap gap-1.5">
                {STACK_PRESETS.map((preset) => {
                  const active = preset.id === selectedPresetId
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPresetId(preset.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/25"
                          : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400"
                      }`}
                    >
                      {preset.tabLabel}
                    </button>
                  )
                })}
              </div>

              <button
                type="button"
                onClick={() => setExploded((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                  exploded
                    ? "bg-amber-500 text-white border-amber-400 shadow-md shadow-amber-500/25"
                    : "bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-blue-500"
                }`}
              >
                <Layers size={13} />
                <span>{exploded ? "Collapse Layers" : "Explode 3D Layers"}</span>
              </button>
            </div>

            <ExplodedPhone3D preset={activePreset} exploded={exploded} darkMode={darkMode} />
          </div>
        </div>
      </div>
    </section>
  )
}
