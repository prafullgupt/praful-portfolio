"use client"

import React, { useEffect, useRef, useState } from "react"
import { Flame, Gauge, Play, RotateCcw, Shield, Trophy, Zap } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

type VehicleMode = "car" | "bike"

interface TrafficEntity {
  id: number
  lane: number // -1 (left), 0 (center), 1 (right)
  t: number // 0 (horizon) -> 1.08 (past camera)
  speedOffset: number
  kind: "traffic" | "nitro" | "coin"
  color: string
  passed?: boolean
}

interface RacerTheme {
  skyTop: string
  skyBottom: string
  horizonGlow: string
  sunColor: string
  cityColor: string
  groundA: string
  groundB: string
  roadA: string
  roadB: string
  curbA: string
  curbB: string
  laneStripe: string
  accent: string
  maxBaseKmh: number
  maxNitroKmh: number
  steerAgility: number
  trafficColors: string[]
}

const THEMES: Record<VehicleMode, RacerTheme> = {
  car: {
    skyTop: "#090d24",
    skyBottom: "#2a1b4e",
    horizonGlow: "#f97316",
    sunColor: "#fbbf24",
    cityColor: "#141834",
    groundA: "#0f2922",
    groundB: "#0b201b",
    roadA: "#1e293b",
    roadB: "#172030",
    curbA: "#ef4444",
    curbB: "#f8fafc",
    laneStripe: "#fde047",
    accent: "#38bdf8",
    maxBaseKmh: 210,
    maxNitroKmh: 295,
    steerAgility: 2.35,
    trafficColors: ["#ef4444", "#3b82f6", "#10b981", "#f59e0b", "#a855f7"],
  },
  bike: {
    skyTop: "#06081a",
    skyBottom: "#1e1042",
    horizonGlow: "#ec4899",
    sunColor: "#22d3ee",
    cityColor: "#0e122d",
    groundA: "#130f2c",
    groundB: "#0c0a21",
    roadA: "#151a30",
    roadB: "#101426",
    curbA: "#06b6d4",
    curbB: "#ec4899",
    laneStripe: "#38bdf8",
    accent: "#22d3ee",
    maxBaseKmh: 235,
    maxNitroKmh: 320,
    steerAgility: 2.85,
    trafficColors: ["#f43f5e", "#06b6d4", "#8b5cf6", "#eab308", "#34d399"],
  },
}

function drawPlayerCar(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  tilt: number,
  nitroActive: boolean,
  invulnFlash: boolean
) {
  if (invulnFlash && Math.floor(Date.now() / 80) % 2 === 0) return

  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(tilt * 0.08)

  // Ground shadow
  ctx.fillStyle = "rgba(0, 0, 0, 0.52)"
  ctx.beginPath()
  ctx.ellipse(0, 18, 44, 11, 0, 0, Math.PI * 2)
  ctx.fill()

  // Twin nitro flames
  if (nitroActive) {
    const flameLen = 14 + Math.random() * 14
    for (const offset of [-15, 15]) {
      const grad = ctx.createLinearGradient(offset, 14, offset, 14 + flameLen)
      grad.addColorStop(0, "#ffffff")
      grad.addColorStop(0.4, "#38bdf8")
      grad.addColorStop(1, "rgba(249,115,22,0)")
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.moveTo(offset - 5, 14)
      ctx.lineTo(offset + 5, 14)
      ctx.lineTo(offset, 14 + flameLen)
      ctx.closePath()
      ctx.fill()
    }
  }

  // Rear tires
  ctx.fillStyle = "#090d16"
  ctx.fillRect(-38, 4, 11, 14)
  ctx.fillRect(27, 4, 11, 14)

  // Lower car chassis (3D rear perspective)
  const bodyGrad = ctx.createLinearGradient(0, -18, 0, 16)
  bodyGrad.addColorStop(0, "#38bdf8")
  bodyGrad.addColorStop(0.55, "#2563eb")
  bodyGrad.addColorStop(1, "#1e3a8a")
  ctx.fillStyle = bodyGrad
  ctx.beginPath()
  ctx.moveTo(-36, 12)
  ctx.lineTo(-32, -8)
  ctx.lineTo(-22, -22)
  ctx.lineTo(22, -22)
  ctx.lineTo(32, -8)
  ctx.lineTo(36, 12)
  ctx.closePath()
  ctx.fill()

  // Rear windshield
  ctx.fillStyle = "#0f172a"
  ctx.beginPath()
  ctx.moveTo(-20, -20)
  ctx.lineTo(20, -20)
  ctx.lineTo(26, -9)
  ctx.lineTo(-26, -9)
  ctx.closePath()
  ctx.fill()

  // Spoiler wing
  ctx.fillStyle = "#0f172a"
  ctx.fillRect(-35, -14, 70, 5)
  ctx.fillStyle = "#22d3ee"
  ctx.fillRect(-35, -14, 70, 1.5)

  // Glowing LED Tail lights
  ctx.fillStyle = "#ff2e63"
  ctx.shadowColor = "#ff2e63"
  ctx.shadowBlur = 10
  ctx.fillRect(-30, -3, 14, 5)
  ctx.fillRect(16, -3, 14, 5)
  ctx.shadowBlur = 0

  // Rear diffuser + twin exhaust
  ctx.fillStyle = "#0f172a"
  ctx.fillRect(-20, 7, 40, 7)
  ctx.fillStyle = "#94a3b8"
  ctx.beginPath()
  ctx.arc(-15, 11, 3, 0, Math.PI * 2)
  ctx.arc(15, 11, 3, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

function drawPlayerBike(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  lean: number,
  nitroActive: boolean,
  invulnFlash: boolean
) {
  if (invulnFlash && Math.floor(Date.now() / 80) % 2 === 0) return

  ctx.save()
  ctx.translate(x, y)

  // Ground shadow stays flat while bike leans!
  ctx.fillStyle = "rgba(0, 0, 0, 0.55)"
  ctx.beginPath()
  ctx.ellipse(lean * 4, 20, 22, 8, 0, 0, Math.PI * 2)
  ctx.fill()

  // Dramatic superbike lean angle
  ctx.rotate(lean * 0.34)

  // Neon exhaust trail
  if (nitroActive) {
    const flameLen = 16 + Math.random() * 14
    const grad = ctx.createLinearGradient(0, 12, 0, 12 + flameLen)
    grad.addColorStop(0, "#ffffff")
    grad.addColorStop(0.4, "#22d3ee")
    grad.addColorStop(1, "rgba(236,72,153,0)")
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.moveTo(-5, 12)
    ctx.lineTo(5, 12)
    ctx.lineTo(0, 12 + flameLen)
    ctx.closePath()
    ctx.fill()
  }

  // Wide rear racing tire with neon rim glow
  ctx.fillStyle = "#090d16"
  ctx.beginPath()
  ctx.roundRect(-8, -2, 16, 22, 6)
  ctx.fill()
  ctx.strokeStyle = "#22d3ee"
  ctx.lineWidth = 1.5
  ctx.strokeRect(-4, 4, 8, 12)

  // Fairing & tail cowl
  const fairingGrad = ctx.createLinearGradient(0, -18, 0, 8)
  fairingGrad.addColorStop(0, "#ec4899")
  fairingGrad.addColorStop(1, "#6366f1")
  ctx.fillStyle = fairingGrad
  ctx.beginPath()
  ctx.moveTo(-13, 0)
  ctx.lineTo(-9, -15)
  ctx.lineTo(9, -15)
  ctx.lineTo(13, 0)
  ctx.closePath()
  ctx.fill()

  // Tail LED bar
  ctx.fillStyle = "#ff2e63"
  ctx.shadowColor = "#ff2e63"
  ctx.shadowBlur = 9
  ctx.fillRect(-7, -9, 14, 3)
  ctx.shadowBlur = 0

  // Rider jacket & shoulders
  ctx.fillStyle = "#0f172a"
  ctx.beginPath()
  ctx.ellipse(0, -18, 13, 10, 0, 0, Math.PI * 2)
  ctx.fill()
  ctx.strokeStyle = "#38bdf8"
  ctx.lineWidth = 1.5
  ctx.stroke()

  // Rider aero helmet + glowing visor strip
  ctx.fillStyle = "#f8fafc"
  ctx.beginPath()
  ctx.arc(0, -31, 8.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = "#0ea5e9"
  ctx.fillRect(-6, -32, 12, 3.5)

  ctx.restore()
}

function drawTrafficVehicle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  color: string,
  kind: TrafficEntity["kind"]
) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)

  if (kind === "nitro" || kind === "coin") {
    const isNitro = kind === "nitro"
    ctx.fillStyle = isNitro ? "#22d3ee" : "#fbbf24"
    ctx.shadowColor = isNitro ? "#22d3ee" : "#fbbf24"
    ctx.shadowBlur = 14
    ctx.beginPath()
    ctx.arc(0, -12, 14, 0, Math.PI * 2)
    ctx.fill()
    ctx.shadowBlur = 0
    ctx.fillStyle = "#0f172a"
    ctx.font = "bold 14px sans-serif"
    ctx.textAlign = "center"
    ctx.textBaseline = "middle"
    ctx.fillText(isNitro ? "⚡" : "★", 0, -11)
    ctx.restore()
    return
  }

  // Traffic Car 3D rear-view sprite
  ctx.fillStyle = "rgba(0,0,0,0.45)"
  ctx.beginPath()
  ctx.ellipse(0, 6, 36, 9, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = "#090d16"
  ctx.fillRect(-33, -4, 9, 11)
  ctx.fillRect(24, -4, 9, 11)

  ctx.fillStyle = color
  ctx.beginPath()
  ctx.moveTo(-32, 2)
  ctx.lineTo(-29, -18)
  ctx.lineTo(-20, -31)
  ctx.lineTo(20, -31)
  ctx.lineTo(29, -18)
  ctx.lineTo(32, 2)
  ctx.closePath()
  ctx.fill()

  ctx.fillStyle = "#0f172a"
  ctx.fillRect(-19, -28, 38, 10)

  ctx.fillStyle = "#ff4d6d"
  ctx.fillRect(-26, -13, 11, 4.5)
  ctx.fillRect(15, -13, 11, 4.5)

  ctx.restore()
}

function Pseudo3DRacer({
  mode,
  onScore,
}: {
  mode: VehicleMode
  onScore?: (score: number) => void
}) {
  const theme = THEMES[mode]
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<"idle" | "playing" | "gameover">("idle")
  const [score, setScore] = useState(0)
  const [speedKmh, setSpeedKmh] = useState(0)
  const [shields, setShields] = useState(3)
  const [nitroPct, setNitroPct] = useState(100)
  const [nearMissBanner, setNearMissBanner] = useState(false)

  const controlsRef = useRef({ left: false, right: false, boost: false, brake: false })
  const nearMissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (nearMissTimerRef.current) clearTimeout(nearMissTimerRef.current)
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== "playing") return
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault()
        controlsRef.current.left = true
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault()
        controlsRef.current.right = true
      } else if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ") {
        e.preventDefault()
        controlsRef.current.boost = true
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault()
        controlsRef.current.brake = true
      }
    }

    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") controlsRef.current.left = false
      if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") controlsRef.current.right = false
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W" || e.key === " ")
        controlsRef.current.boost = false
      if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") controlsRef.current.brake = false
    }

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("keyup", onKeyUp)
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("keyup", onKeyUp)
    }
  }, [status])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const W = canvas.width
    const H = canvas.height
    const horizonY = H * 0.4

    let playerX = 0 // -0.95 to 0.95
    let playerTilt = 0
    let worldZ = 0
    let currentKmh = 110
    let localScore = 0
    let localShields = 3
    let localNitro = 100
    let invulnFrames = 0
    let spawnCooldown = 0.65
    let nextEntityId = 1
    let entities: TrafficEntity[] = []
    let lastReportedScore = 0
    let ended = false
    let lastTs = performance.now()
    let rafId = 0

    const triggerNearMiss = () => {
      setNearMissBanner(true)
      if (nearMissTimerRef.current) clearTimeout(nearMissTimerRef.current)
      nearMissTimerRef.current = setTimeout(() => setNearMissBanner(false), 650)
    }

    const renderFrame = (ts: number) => {
      const dt = Math.min(0.05, (ts - lastTs) / 1000)
      lastTs = ts

      if (status === "playing" && !ended) {
        const c = controlsRef.current
        const steerDir = (c.right ? 1 : 0) - (c.left ? 1 : 0)
        playerX = Math.max(-0.92, Math.min(0.92, playerX + steerDir * theme.steerAgility * dt))
        playerTilt += (steerDir - playerTilt) * Math.min(1, dt * 12)

        const boostActive = c.boost && localNitro > 2
        if (boostActive) {
          localNitro = Math.max(0, localNitro - 28 * dt)
        } else {
          localNitro = Math.min(100, localNitro + 7 * dt)
        }

        const rampBonus = Math.min(55, localScore / 70)
        const targetKmh = c.brake
          ? 75
          : boostActive
            ? theme.maxNitroKmh
            : Math.min(theme.maxBaseKmh + 40, 125 + rampBonus)

        currentKmh += (targetKmh - currentKmh) * Math.min(1, dt * 3.5)
        worldZ += (currentKmh / 35) * dt

        localScore += Math.round((currentKmh / 35) * (boostActive ? 1.8 : 1))
        if (invulnFrames > 0) invulnFrames -= 1

        // Spawn traffic / nitro / coins
        spawnCooldown -= dt
        if (spawnCooldown <= 0) {
          const lanes = [-0.66, 0, 0.66]
          const chosenLane = lanes[Math.floor(Math.random() * lanes.length)]
          const roll = Math.random()
          const kind: TrafficEntity["kind"] =
            roll < 0.14 ? "nitro" : roll < 0.28 ? "coin" : "traffic"
          entities.push({
            id: nextEntityId++,
            lane: chosenLane,
            t: 0.02,
            speedOffset: kind === "traffic" ? 0.24 + Math.random() * 0.25 : 0,
            kind,
            color: theme.trafficColors[Math.floor(Math.random() * theme.trafficColors.length)],
          })
          spawnCooldown = Math.max(0.32, 0.86 - Math.min(0.45, localScore / 9000))
        }

        // Advance entities & evaluate collisions
        const surviving: TrafficEntity[] = []
        for (const ent of entities) {
          const approachRate = ((currentKmh / 140) - ent.speedOffset) * 0.58
          ent.t += Math.max(0.18, approachRate) * dt

          // Near-miss reward
          if (
            ent.kind === "traffic" &&
            !ent.passed &&
            ent.t > 0.85 &&
            Math.abs(ent.lane - playerX) > 0.28 &&
            Math.abs(ent.lane - playerX) < 0.54
          ) {
            ent.passed = true
            localScore += 30
            playGameSfx("score")
            triggerNearMiss()
          }

          // Hitbox near player (t around 0.82 - 0.98)
          if (ent.t >= 0.82 && ent.t <= 0.98 && Math.abs(ent.lane - playerX) < (mode === "bike" ? 0.24 : 0.29)) {
            if (ent.kind === "nitro") {
              localNitro = Math.min(100, localNitro + 35)
              localScore += 40
              playGameSfx("score")
              continue
            }
            if (ent.kind === "coin") {
              localScore += 60
              playGameSfx("score")
              continue
            }
            if (invulnFrames === 0) {
              localShields -= 1
              setShields(localShields)
              invulnFrames = 65
              currentKmh = Math.max(70, currentKmh * 0.55)
              playGameSfx("fail")
              if (localShields <= 0) {
                ended = true
                setScore(localScore)
                onScore?.(localScore)
                setStatus("gameover")
                break
              }
            }
            continue
          }

          if (ent.t < 1.12) surviving.push(ent)
        }
        entities = surviving

        if (!ended) {
          setScore(localScore)
          if (localScore - lastReportedScore >= 100) {
            lastReportedScore = localScore
            onScore?.(localScore)
          }
          setSpeedKmh(Math.round(currentKmh))
          setNitroPct(Math.round(localNitro))
        }
      } else {
        // Gentle idle attract animation before pressing Start
        worldZ += 1.4 * dt
      }

      // 1. Sky & Horizon Gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY)
      skyGrad.addColorStop(0, theme.skyTop)
      skyGrad.addColorStop(1, theme.skyBottom)
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, W, horizonY + 2)

      // Sun / Neon Moon
      const curvePhase = Math.sin(worldZ * 0.22)
      const sunX = W * 0.5 + curvePhase * 55 - playerX * 28
      ctx.fillStyle = theme.sunColor
      ctx.shadowColor = theme.horizonGlow
      ctx.shadowBlur = 24
      ctx.beginPath()
      ctx.arc(sunX, horizonY - 22, 34, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0

      // Skyline Silhouette
      ctx.fillStyle = theme.cityColor
      const skylineBars = [18, 32, 24, 42, 26, 36, 20, 44, 28, 34, 22, 38, 25]
      skylineBars.forEach((bh, idx) => {
        const bx = ((idx * 46 - playerX * 35 + curvePhase * 30) % (W + 60) + (W + 60)) % (W + 60) - 30
        ctx.fillRect(bx, horizonY - bh, 34, bh + 2)
      })

      // 2. Pseudo-3D Road Strips
      const strips = 48
      const curveAmount = curvePhase * 0.85
      for (let i = 0; i < strips; i += 1) {
        const t0 = i / strips
        const t1 = (i + 1) / strips
        const y0 = horizonY + t0 * t0 * (H - horizonY)
        const y1 = horizonY + t1 * t1 * (H - horizonY)
        const stripH = Math.max(1, y1 - y0 + 0.6)

        const depthZ = 2.4 / Math.max(0.08, t1)
        const stripePhase = Math.floor(depthZ + worldZ * 3.5) % 2 === 0

        // Grass / Shoulder Ground
        ctx.fillStyle = stripePhase ? theme.groundA : theme.groundB
        ctx.fillRect(0, y0, W, stripH)

        const roadHalf = W * (0.045 + 0.44 * t1)
        const curveShift = curveAmount * Math.pow(1 - t1, 2) * 115
        const centerX = W / 2 - playerX * (t1 * 135) + curveShift

        // Curbs
        const curbW = Math.max(3, roadHalf * 0.09)
        ctx.fillStyle = stripePhase ? theme.curbA : theme.curbB
        ctx.fillRect(centerX - roadHalf - curbW, y0, roadHalf * 2 + curbW * 2, stripH)

        // Asphalt Road
        ctx.fillStyle = stripePhase ? theme.roadA : theme.roadB
        ctx.fillRect(centerX - roadHalf, y0, roadHalf * 2, stripH)

        // Dashed 3-Lane Dividers
        if (stripePhase) {
          ctx.fillStyle = theme.laneStripe
          const laneW = Math.max(2, roadHalf * 0.025)
          ctx.fillRect(centerX - roadHalf * 0.34 - laneW / 2, y0, laneW, stripH)
          ctx.fillRect(centerX + roadHalf * 0.34 - laneW / 2, y0, laneW, stripH)
        }

        // Roadside Neon Pylons / Trees every 6th segment
        if (i % 6 === 0 && stripePhase) {
          const pillarH = 8 + t1 * 38
          const pillarW = 2 + t1 * 6
          ctx.fillStyle = theme.accent
          ctx.fillRect(centerX - roadHalf - curbW - 14 * t1 - pillarW, y0 - pillarH, pillarW, pillarH)
          ctx.fillRect(centerX + roadHalf + curbW + 14 * t1, y0 - pillarH, pillarW, pillarH)
        }
      }

      // 3. Draw Depth-Sorted 3D Traffic & Pickups
      const sorted = [...entities].sort((a, b) => a.t - b.t)
      for (const ent of sorted) {
        const t = ent.t
        const py = horizonY + t * t * (H - horizonY)
        const roadHalf = W * (0.045 + 0.44 * t)
        const curveShift = curveAmount * Math.pow(1 - t, 2) * 115
        const centerX = W / 2 - playerX * (t * 135) + curveShift
        const ex = centerX + ent.lane * (roadHalf * 0.68)
        const scale = Math.max(0.14, t * 1.15)
        drawTrafficVehicle(ctx, ex, py, scale, ent.color, ent.kind)
      }

      // 4. Draw Player 3D Car or Leaning Bike
      const playerScreenX = W / 2
      const playerScreenY = H - 34
      const isNitro = controlsRef.current.boost && localNitro > 2 && status === "playing"
      if (mode === "car") {
        drawPlayerCar(ctx, playerScreenX, playerScreenY, playerTilt, isNitro, invulnFrames > 0)
      } else {
        drawPlayerBike(ctx, playerScreenX, playerScreenY, playerTilt, isNitro, invulnFrames > 0)
      }

      rafId = requestAnimationFrame(renderFrame)
    }

    rafId = requestAnimationFrame(renderFrame)
    return () => cancelAnimationFrame(rafId)
  }, [status, mode, theme, onScore])

  const startRace = () => {
    controlsRef.current = { left: false, right: false, boost: false, brake: false }
    setScore(0)
    setShields(3)
    setNitroPct(100)
    setSpeedKmh(110)
    setStatus("playing")
  }

  const handleCanvasPointer = (clientX: number) => {
    const canvas = canvasRef.current
    if (!canvas || status !== "playing") return
    const rect = canvas.getBoundingClientRect()
    const ratio = (clientX - rect.left) / rect.width
    controlsRef.current.left = ratio < 0.42
    controlsRef.current.right = ratio > 0.58
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Live Telemetry Bar */}
      <div className="w-full max-w-[540px] flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 inline-flex items-center gap-1.5">
          <Trophy size={13} className="text-amber-500" />
          Score: {score}
        </span>

        <span className="px-3 py-1.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/60 text-cyan-700 dark:text-cyan-300 inline-flex items-center gap-1.5">
          <Gauge size={13} />
          {speedKmh} km/h
        </span>

        <span className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 inline-flex items-center gap-1.5">
          <Zap size={13} />
          Nitro: {nitroPct}%
        </span>

        <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 inline-flex items-center gap-1">
          <Shield size={13} />
          {Array.from({ length: Math.max(0, shields) }).map((_, i) => (
            <span key={i}>♥</span>
          ))}
          {shields === 0 && <span>0</span>}
        </span>
      </div>

      {/* 3D Canvas Playfield */}
      <div className="relative w-full max-w-[540px] rounded-2xl overflow-hidden border-2 border-slate-700 shadow-2xl bg-slate-950">
        <canvas
          ref={canvasRef}
          width={520}
          height={340}
          onTouchStart={(e) => handleCanvasPointer(e.touches[0].clientX)}
          onTouchMove={(e) => handleCanvasPointer(e.touches[0].clientX)}
          onTouchEnd={() => {
            controlsRef.current.left = false
            controlsRef.current.right = false
          }}
          className="w-full h-auto block touch-none"
        />

        {nearMissBanner && status === "playing" && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-[11px] font-black shadow-lg animate-bounce">
            +30 NEAR MISS!
          </div>
        )}

        {status !== "playing" && (
          <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-5 text-center text-white">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300 mb-1">
              {mode === "car" ? "3D Highway Sports Car" : "3D Neon Superbike"}
            </p>
            <h3 className="text-2xl sm:text-3xl font-black mb-2">
              {status === "gameover" ? `Final Score: ${score}` : mode === "car" ? "Turbo 3D Car Racer" : "Moto 3D Bike Rush"}
            </h3>
            <p className="text-xs text-slate-300 max-w-xs mb-5">
              Weave through 3D traffic, collect ⚡ Nitro &amp; ★ Stars, and rack up near-miss bonuses!
            </p>
            <button
              type="button"
              onClick={startRace}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl"
            >
              {status === "gameover" ? <RotateCcw size={16} /> : <Play size={16} />}
              <span>{status === "gameover" ? "Race Again" : "Start 3D Race"}</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile & Desktop On-Screen Racing Controls */}
      <div className="w-full max-w-[540px] grid grid-cols-3 gap-2.5 select-none">
        <button
          type="button"
          onMouseDown={() => (controlsRef.current.left = true)}
          onMouseUp={() => (controlsRef.current.left = false)}
          onMouseLeave={() => (controlsRef.current.left = false)}
          onTouchStart={(e) => {
            e.preventDefault()
            controlsRef.current.left = true
          }}
          onTouchEnd={() => (controlsRef.current.left = false)}
          className="py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 active:bg-blue-600 active:text-white border border-slate-200 dark:border-slate-700 font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-100"
        >
          ◀ {mode === "bike" ? "Lean Left" : "Steer Left"}
        </button>

        <button
          type="button"
          onMouseDown={() => (controlsRef.current.boost = true)}
          onMouseUp={() => (controlsRef.current.boost = false)}
          onMouseLeave={() => (controlsRef.current.boost = false)}
          onTouchStart={(e) => {
            e.preventDefault()
            controlsRef.current.boost = true
          }}
          onTouchEnd={() => (controlsRef.current.boost = false)}
          className="py-3.5 rounded-2xl bg-gradient-to-r from-cyan-600 to-indigo-600 active:scale-95 text-white font-extrabold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 shadow-md"
        >
          <Flame size={15} />
          <span>NITRO</span>
        </button>

        <button
          type="button"
          onMouseDown={() => (controlsRef.current.right = true)}
          onMouseUp={() => (controlsRef.current.right = false)}
          onMouseLeave={() => (controlsRef.current.right = false)}
          onTouchStart={(e) => {
            e.preventDefault()
            controlsRef.current.right = true
          }}
          onTouchEnd={() => (controlsRef.current.right = false)}
          className="py-3.5 rounded-2xl bg-slate-100 dark:bg-slate-800 active:bg-blue-600 active:text-white border border-slate-200 dark:border-slate-700 font-extrabold text-xs sm:text-sm text-slate-800 dark:text-slate-100"
        >
          {mode === "bike" ? "Lean Right" : "Steer Right"} ▶
        </button>
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        Desktop: Arrow Keys / WASD + Space (Nitro) • Phone: Tap buttons below or swipe left/right on the road
      </p>
    </div>
  )
}

export function CarRacing3DGame({ onScore }: InteractiveGameProps) {
  return <Pseudo3DRacer mode="car" onScore={onScore} />
}

export function BikeRacing3DGame({ onScore }: InteractiveGameProps) {
  return <Pseudo3DRacer mode="bike" onScore={onScore} />
}
