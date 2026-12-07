"use client"

import React, { useState, useEffect, useRef, useCallback } from "react"
import { Play, RotateCcw, Zap } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

/* ============================================================================
   6. NEON SNAKE ARCADE (14x14)
============================================================================ */
interface Point {
  x: number
  y: number
}

function randomFood(snake: Point[]): Point {
  while (true) {
    const p = { x: Math.floor(Math.random() * 14), y: Math.floor(Math.random() * 14) }
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p
  }
}

export function SnakeArcadeGame({ onScore }: InteractiveGameProps) {
  const [snake, setSnake] = useState<Point[]>([
    { x: 6, y: 7 },
    { x: 5, y: 7 },
  ])
  const [food, setFood] = useState<Point>({ x: 10, y: 7 })
  const [running, setRunning] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [score, setScore] = useState(0)
  const touchStartRef = useRef<Point | null>(null)
  const stateRef = useRef<{
    snake: Point[]
    food: Point
    dir: Point
    queue: Point[]
    score: number
  }>({
    snake: [
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ],
    food: { x: 10, y: 7 },
    dir: { x: 1, y: 0 },
    queue: [],
    score: 0,
  })

  const changeDir = useCallback((nx: number, ny: number) => {
    const cur = stateRef.current
    const lastPlanned = cur.queue.length > 0 ? cur.queue[cur.queue.length - 1] : cur.dir
    if (lastPlanned.x + nx === 0 && lastPlanned.y + ny === 0) return
    if (lastPlanned.x === nx && lastPlanned.y === ny) return
    if (cur.queue.length < 2) {
      cur.queue.push({ x: nx, y: ny })
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return
      if (e.key === "ArrowUp" || e.key === "w" || e.key === "W") {
        e.preventDefault()
        changeDir(0, -1)
      } else if (e.key === "ArrowDown" || e.key === "s" || e.key === "S") {
        e.preventDefault()
        changeDir(0, 1)
      } else if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault()
        changeDir(-1, 0)
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault()
        changeDir(1, 0)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [changeDir, running])

  useEffect(() => {
    if (!running || gameOver) return
    const speed = Math.max(85, 165 - Math.floor(score / 20) * 5)
    const timer = setInterval(() => {
      const cur = stateRef.current
      if (cur.queue.length > 0) {
        cur.dir = cur.queue.shift()!
      }
      const head = {
        x: cur.snake[0].x + cur.dir.x,
        y: cur.snake[0].y + cur.dir.y,
      }
      if (
        head.x < 0 ||
        head.x >= 14 ||
        head.y < 0 ||
        head.y >= 14 ||
        cur.snake.some((p) => p.x === head.x && p.y === head.y)
      ) {
        playGameSfx("fail")
        setGameOver(true)
        setRunning(false)
        return
      }
      const ate = head.x === cur.food.x && head.y === cur.food.y
      const nextSnake = ate ? [head, ...cur.snake] : [head, ...cur.snake.slice(0, -1)]
      cur.snake = nextSnake
      setSnake(nextSnake)
      if (ate) {
        const nextFood = randomFood(nextSnake)
        cur.food = nextFood
        cur.score += 10
        setFood(nextFood)
        setScore(cur.score)
        onScore?.(cur.score)
        playGameSfx("score")
      }
    }, speed)
    return () => clearInterval(timer)
  }, [running, gameOver, score, onScore])

  const startOrReset = () => {
    const init = [
      { x: 6, y: 7 },
      { x: 5, y: 7 },
    ]
    const initFood = randomFood(init)
    stateRef.current = { snake: init, food: initFood, dir: { x: 1, y: 0 }, queue: [], score: 0 }
    setSnake(init)
    setFood(initFood)
    setScore(0)
    setGameOver(false)
    setRunning(true)
    playGameSfx("click")
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 text-xs font-bold">
        <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          Score: {score} • Length: {snake.length}
        </span>
        <button
          type="button"
          onClick={startOrReset}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700"
        >
          {running ? <RotateCcw size={13} /> : <Play size={13} />}
          <span>{gameOver ? "Play Again" : running ? "Restart" : "Start Snake"}</span>
        </button>
      </div>

      <div className="relative">
        <div
          onTouchStart={(e) => {
            touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
          }}
          onTouchEnd={(e) => {
            if (!touchStartRef.current) return
            const dx = e.changedTouches[0].clientX - touchStartRef.current.x
            const dy = e.changedTouches[0].clientY - touchStartRef.current.y
            touchStartRef.current = null
            if (Math.abs(dx) < 18 && Math.abs(dy) < 18) return
            if (Math.abs(dx) > Math.abs(dy)) changeDir(dx > 0 ? 1 : -1, 0)
            else changeDir(0, dy > 0 ? 1 : -1)
          }}
          className="grid gap-0.5 p-2 rounded-2xl bg-slate-900 border border-slate-700 shadow-lg touch-none"
          style={{ gridTemplateColumns: "repeat(14, minmax(0, 1fr))" }}
        >
          {Array.from({ length: 196 }, (_, idx) => {
            const x = idx % 14
            const y = Math.floor(idx / 14)
            const isHead = snake[0].x === x && snake[0].y === y
            const isBody = snake.some((p, i) => i > 0 && p.x === x && p.y === y)
            const isFood = food.x === x && food.y === y
            return (
              <div
                key={idx}
                className={`w-4 h-4 sm:w-5 sm:h-5 rounded-[4px] transition-colors ${
                  isHead
                    ? "bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                    : isBody
                      ? "bg-emerald-500/90"
                      : isFood
                        ? "bg-rose-500 rounded-full animate-pulse shadow-[0_0_8px_#f43f5e]"
                        : "bg-slate-800/70"
                }`}
              />
            )
          })}
        </div>

        {!running && (
          <div className="absolute inset-0 rounded-2xl bg-slate-950/65 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center text-white">
            <p className="text-lg font-black mb-1">
              {gameOver ? `Game Over! Score: ${score}` : "Neon Snake Ready"}
            </p>
            <p className="text-[11px] text-slate-300 mb-3">
              Use Arrow keys, WASD, swipe, or D-pad below
            </p>
            <button
              type="button"
              onClick={startOrReset}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-extrabold shadow-lg"
            >
              <Play size={14} /> {gameOver ? "Play Again" : "Start Game"}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2 w-40">
        <div />
        <button
          type="button"
          onClick={() => changeDir(0, -1)}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 active:bg-emerald-600 active:text-white"
        >
          ↑
        </button>
        <div />
        <button
          type="button"
          onClick={() => changeDir(-1, 0)}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 active:bg-emerald-600 active:text-white"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => changeDir(0, 1)}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 active:bg-emerald-600 active:text-white"
        >
          ↓
        </button>
        <button
          type="button"
          onClick={() => changeDir(1, 0)}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 active:bg-emerald-600 active:text-white"
        >
          →
        </button>
      </div>
    </div>
  )
}

/* ============================================================================
   7. CYBER BRICK BREAKER (HTML5 CANVAS)
============================================================================ */
export function BrickBreakerGame({ onScore }: InteractiveGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [status, setStatus] = useState<"idle" | "playing" | "won" | "lost">("idle")
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const paddleXRef = useRef(135)
  const keyMoveRef = useRef<-1 | 0 | 1>(0)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (status !== "playing") return
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        e.preventDefault()
        keyMoveRef.current = -1
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        e.preventDefault()
        keyMoveRef.current = 1
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      if (
        e.key === "ArrowLeft" ||
        e.key === "ArrowRight" ||
        e.key === "a" ||
        e.key === "A" ||
        e.key === "d" ||
        e.key === "D"
      ) {
        keyMoveRef.current = 0
      }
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
    const paddleW = 72
    const paddleH = 10
    let ballX = W / 2
    let ballY = H - 35
    let dx = 3.2
    let dy = -3.2
    let localLives = 3
    let localScore = 0
    let rafId = 0

    const cols = 6
    const rows = 4
    const bricks: { x: number; y: number; alive: boolean; color: string }[] = []
    const colors = ["#38bdf8", "#818cf8", "#34d399", "#fb7185"]
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        bricks.push({ x: 14 + c * 54, y: 20 + r * 22, alive: true, color: colors[r] })
      }
    }

    const drawFrame = () => {
      ctx.fillStyle = "#0f172a"
      ctx.fillRect(0, 0, W, H)

      for (const b of bricks) {
        if (!b.alive) continue
        ctx.fillStyle = b.color
        ctx.beginPath()
        ctx.roundRect(b.x, b.y, 46, 14, 4)
        ctx.fill()
      }

      if (status === "playing" && keyMoveRef.current !== 0) {
        paddleXRef.current = Math.max(
          0,
          Math.min(W - paddleW, paddleXRef.current + keyMoveRef.current * 5.2)
        )
      }

      ctx.fillStyle = "#22d3ee"
      ctx.shadowColor = "#22d3ee"
      ctx.shadowBlur = 8
      ctx.beginPath()
      ctx.roundRect(paddleXRef.current, H - 18, paddleW, paddleH, 5)
      ctx.fill()
      ctx.shadowBlur = 0

      ctx.fillStyle = "#f8fafc"
      ctx.beginPath()
      ctx.arc(ballX, ballY, 6, 0, Math.PI * 2)
      ctx.fill()

      if (status !== "playing") return

      ballX += dx
      ballY += dy

      if (ballX <= 6 || ballX >= W - 6) dx = -dx
      if (ballY <= 6) dy = -dy

      if (
        ballY >= H - 24 &&
        ballY <= H - 12 &&
        ballX >= paddleXRef.current &&
        ballX <= paddleXRef.current + paddleW
      ) {
        const hitOffset = (ballX - (paddleXRef.current + paddleW / 2)) / (paddleW / 2)
        dx = hitOffset * 4.2
        dy = -Math.abs(dy)
        playGameSfx("click")
      }

      for (const b of bricks) {
        if (!b.alive) continue
        if (ballX >= b.x && ballX <= b.x + 46 && ballY >= b.y && ballY <= b.y + 14) {
          b.alive = false
          dy = -dy
          localScore += 20
          setScore(localScore)
          onScore?.(localScore)
          playGameSfx("score")
          if (bricks.every((item) => !item.alive)) {
            playGameSfx("win")
            setStatus("won")
            return
          }
          break
        }
      }

      if (ballY > H) {
        localLives -= 1
        setLives(localLives)
        playGameSfx("fail")
        if (localLives <= 0) {
          setStatus("lost")
          return
        }
        ballX = W / 2
        ballY = H - 35
        dx = 3.2
        dy = -3.2
      }

      rafId = requestAnimationFrame(drawFrame)
    }

    rafId = requestAnimationFrame(drawFrame)
    return () => cancelAnimationFrame(rafId)
  }, [status, onScore])

  const movePaddle = (clientX: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    const x = ((clientX - rect.left) / rect.width) * canvas.width - 36
    paddleXRef.current = Math.max(0, Math.min(canvas.width - 72, x))
  }

  const startOrRestart = () => {
    setScore(0)
    setLives(3)
    paddleXRef.current = 135
    setStatus("playing")
    playGameSfx("click")
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          Score: {score}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300">
          Lives: {lives}
        </span>
        <button
          type="button"
          onClick={startOrRestart}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 text-white"
        >
          <Play size={13} /> {status === "playing" ? "Restart" : "Launch Ball"}
        </button>
      </div>

      <div className="relative w-full max-w-[344px]">
        <canvas
          ref={canvasRef}
          width={344}
          height={260}
          onMouseMove={(e) => movePaddle(e.clientX)}
          onTouchMove={(e) => movePaddle(e.touches[0].clientX)}
          className="w-full rounded-2xl border border-slate-700 bg-slate-900 touch-none shadow-lg"
        />

        {status !== "playing" && (
          <div className="absolute inset-0 rounded-2xl bg-slate-950/60 backdrop-blur-[1px] flex flex-col items-center justify-center p-4 text-center text-white">
            <p className="text-lg font-black mb-1">
              {status === "won"
                ? `All Bricks Cleared! Score: ${score}`
                : status === "lost"
                  ? `Out of Lives! Score: ${score}`
                  : "Cyber Brick Breaker"}
            </p>
            <p className="text-[11px] text-slate-300 mb-3">
              Move mouse, drag finger, or press Left / Right arrows
            </p>
            <button
              type="button"
              onClick={startOrRestart}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-cyan-500 text-slate-950 text-xs font-extrabold shadow-lg"
            >
              <Play size={14} /> {status === "idle" ? "Launch Ball" : "Play Again"}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

/* ============================================================================
   8. WHACK-A-BUG (30s REFLEX SPRINT)
============================================================================ */
type BugTile = "empty" | "bug" | "star" | "bomb"

export function WhackABugGame({ onScore }: InteractiveGameProps) {
  const [cells, setCells] = useState<BugTile[]>(Array(9).fill("empty"))
  const [score, setScore] = useState(0)
  const [squashed, setSquashed] = useState(0)
  const [timeLeft, setTimeLeft] = useState(30)
  const [playing, setPlaying] = useState(false)
  const [finished, setFinished] = useState(false)
  const [lastPop, setLastPop] = useState<{ idx: number; label: string } | null>(null)
  const popTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (popTimerRef.current) clearTimeout(popTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (!playing) return
    const countdown = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false)
          setFinished(true)
          setCells(Array(9).fill("empty"))
          playGameSfx("win")
          return 0
        }
        return t - 1
      })
    }, 1000)

    const spawner = setInterval(() => {
      const next: BugTile[] = Array(9).fill("empty")
      const idx1 = Math.floor(Math.random() * 9)
      next[idx1] = Math.random() < 0.2 ? "star" : "bug"
      const idx2 = Math.floor(Math.random() * 9)
      if (idx2 !== idx1 && Math.random() < 0.45) {
        next[idx2] = Math.random() < 0.45 ? "bomb" : "bug"
      }
      setCells(next)
    }, 620)

    return () => {
      clearInterval(countdown)
      clearInterval(spawner)
    }
  }, [playing])

  const tapCell = (i: number) => {
    if (!playing) return
    const type = cells[i]
    if (type === "empty") return
    const delta = type === "star" ? 25 : type === "bug" ? 10 : -15
    if (type === "bomb") playGameSfx("fail")
    else {
      playGameSfx("score")
      setSquashed((q) => q + 1)
    }

    setLastPop({ idx: i, label: delta > 0 ? `+${delta}` : `${delta}` })
    if (popTimerRef.current) clearTimeout(popTimerRef.current)
    popTimerRef.current = setTimeout(() => setLastPop(null), 320)

    setScore((s) => {
      const ns = Math.max(0, s + delta)
      onScore?.(ns)
      return ns
    })
    setCells((prev) => prev.map((c, idx) => (idx === i ? "empty" : c)))
  }

  const start = () => {
    setScore(0)
    setSquashed(0)
    setTimeLeft(30)
    setFinished(false)
    setPlaying(true)
    playGameSfx("click")
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300">
          Time: {timeLeft}s
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
          Score: {score}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          Squashed: {squashed}
        </span>
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-1 px-4 py-1.5 rounded-xl bg-rose-600 text-white"
        >
          <Zap size={13} /> {playing ? "Restart" : "Start Sprint"}
        </button>
      </div>

      <div className="grid grid-cols-3 gap-3 p-3 rounded-3xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        {cells.map((tile, i) => (
          <button
            key={i}
            type="button"
            onClick={() => tapCell(i)}
            className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl text-3xl flex items-center justify-center transition-all active:scale-90 ${
              tile === "bug"
                ? "bg-emerald-500/20 border-2 border-emerald-500"
                : tile === "star"
                  ? "bg-amber-400/25 border-2 border-amber-400"
                  : tile === "bomb"
                    ? "bg-rose-500/20 border-2 border-rose-500"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
            }`}
          >
            {tile === "bug" ? "🐛" : tile === "star" ? "🚀" : tile === "bomb" ? "💣" : ""}
            {lastPop?.idx === i && (
              <span
                className={`absolute text-xs font-black ${
                  lastPop.label.startsWith("+") ? "text-emerald-500" : "text-rose-500"
                }`}
              >
                {lastPop.label}
              </span>
            )}
          </button>
        ))}
      </div>

      {finished && (
        <div className="px-4 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-xs sm:text-sm font-extrabold">
          Sprint Complete! Final Score: {score} ({squashed} bugs squashed)
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   9. SIMON SEQUENCE MEMORY
============================================================================ */
const SIMON_PADS = [
  { id: 0, label: "Cyan", sfx: "pad0" as const, activeClass: "bg-cyan-400 scale-105 shadow-[0_0_24px_#22d3ee]", idleClass: "bg-cyan-600/80" },
  { id: 1, label: "Rose", sfx: "pad1" as const, activeClass: "bg-rose-400 scale-105 shadow-[0_0_24px_#fb7185]", idleClass: "bg-rose-600/80" },
  { id: 2, label: "Emerald", sfx: "pad2" as const, activeClass: "bg-emerald-400 scale-105 shadow-[0_0_24px_#34d399]", idleClass: "bg-emerald-600/80" },
  { id: 3, label: "Amber", sfx: "pad3" as const, activeClass: "bg-amber-300 scale-105 shadow-[0_0_24px_#fbbf24]", idleClass: "bg-amber-500/80" },
]

export function SimonSequenceGame({ onScore }: InteractiveGameProps) {
  const [sequence, setSequence] = useState<number[]>([])
  const [userStep, setUserStep] = useState(0)
  const [litPad, setLitPad] = useState<number | null>(null)
  const [phase, setPhase] = useState<"idle" | "showing" | "input" | "over">("idle")
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([])

  const clearAllTimers = () => {
    timersRef.current.forEach(clearTimeout)
    timersRef.current = []
  }

  useEffect(() => () => clearAllTimers(), [])

  const playPattern = (seq: number[]) => {
    clearAllTimers()
    setPhase("showing")
    seq.forEach((padId, i) => {
      const t1 = setTimeout(() => {
        setLitPad(padId)
        playGameSfx(SIMON_PADS[padId].sfx)
      }, i * 540 + 200)
      const t2 = setTimeout(() => setLitPad(null), i * 540 + 460)
      timersRef.current.push(t1, t2)
    })
    const done = setTimeout(() => {
      setPhase("input")
      setUserStep(0)
    }, seq.length * 540 + 500)
    timersRef.current.push(done)
  }

  const startGame = () => {
    const first = [Math.floor(Math.random() * 4)]
    setSequence(first)
    playPattern(first)
  }

  const tapPad = (padId: number) => {
    if (phase !== "input") return
    setLitPad(padId)
    const flashOff = setTimeout(() => setLitPad(null), 180)
    timersRef.current.push(flashOff)

    if (padId !== sequence[userStep]) {
      playGameSfx("fail")
      setPhase("over")
      return
    }

    playGameSfx(SIMON_PADS[padId].sfx)
    const nextStep = userStep + 1
    if (nextStep === sequence.length) {
      onScore?.(sequence.length * 100)
      const nextSeq = [...sequence, Math.floor(Math.random() * 4)]
      setSequence(nextSeq)
      const nextRoundTimer = setTimeout(() => playPattern(nextSeq), 460)
      timersRef.current.push(nextRoundTimer)
    } else {
      setUserStep(nextStep)
    }
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-3 text-xs font-bold">
        <span className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          Round: {sequence.length}
        </span>
        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 text-white"
        >
          <Play size={13} /> {phase === "idle" || phase === "over" ? "Start Pattern" : "Restart"}
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 p-3 rounded-3xl bg-slate-900 border border-slate-700">
        {SIMON_PADS.map((pad) => (
          <button
            key={pad.id}
            type="button"
            onClick={() => tapPad(pad.id)}
            aria-label={pad.label}
            className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl transition-all duration-150 ${
              litPad === pad.id ? pad.activeClass : pad.idleClass
            }`}
          />
        ))}
      </div>

      <p className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-300">
        {phase === "showing"
          ? "Watch & listen to sequence..."
          : phase === "input"
            ? `Your turn! Step ${userStep + 1} / ${sequence.length}`
            : phase === "over"
              ? `Wrong step! Reached Round ${sequence.length}.`
              : "Press Start Pattern to begin."}
      </p>
    </div>
  )
}

/* ============================================================================
   10. MILLISECOND REACTION TIME LAB
============================================================================ */
export function ReactionTimeGame({ onScore }: InteractiveGameProps) {
  const [stage, setStage] = useState<"idle" | "wait" | "go" | "tooSoon" | "result">("idle")
  const [ms, setMs] = useState<number | null>(null)
  const [history, setHistory] = useState<number[]>([])
  const startTimeRef = useRef<number>(0)
  const waitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (waitTimerRef.current) clearTimeout(waitTimerRef.current)
    }
  }, [])

  const handlePadClick = () => {
    if (stage === "idle" || stage === "result" || stage === "tooSoon") {
      setStage("wait")
      playGameSfx("click")
      const delay = 1400 + Math.floor(Math.random() * 2000)
      waitTimerRef.current = setTimeout(() => {
        startTimeRef.current = performance.now()
        setStage("go")
      }, delay)
    } else if (stage === "wait") {
      if (waitTimerRef.current) clearTimeout(waitTimerRef.current)
      playGameSfx("fail")
      setStage("tooSoon")
    } else if (stage === "go") {
      const elapsed = Math.round(performance.now() - startTimeRef.current)
      setMs(elapsed)
      setHistory((prev) => [elapsed, ...prev].slice(0, 5))
      playGameSfx("score")
      onScore?.(Math.max(50, 1000 - elapsed))
      setStage("result")
    }
  }

  const avg = history.length > 0 ? Math.round(history.reduce((a, b) => a + b, 0) / history.length) : null
  const tier =
    ms === null
      ? ""
      : ms < 190
        ? "F1 Reflex!"
        : ms < 245
          ? "Lightning Fast"
          : ms < 310
            ? "Solid Reflex"
            : "Keep Warming Up"

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={handlePadClick}
        className={`w-full max-w-md h-52 rounded-3xl flex flex-col items-center justify-center p-6 text-white font-extrabold transition-colors shadow-xl select-none cursor-pointer ${
          stage === "wait"
            ? "bg-amber-500"
            : stage === "go"
              ? "bg-emerald-500"
              : stage === "tooSoon"
                ? "bg-rose-600"
                : "bg-gradient-to-br from-blue-600 to-indigo-700"
        }`}
      >
        <span className="text-2xl sm:text-3xl mb-1">
          {stage === "idle" && "Tap to Start"}
          {stage === "wait" && "Wait for Green..."}
          {stage === "go" && "TAP NOW!"}
          {stage === "tooSoon" && "Too Early! Tap to Retry"}
          {stage === "result" && `${ms} ms • ${tier}`}
        </span>
        <span className="text-xs font-medium text-white/85">
          {stage === "result" ? "Tap box to test again" : "Measures reaction latency cleanly in browser"}
        </span>
      </button>

      {history.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            5-Run Avg: {avg} ms
          </span>
          {history.map((val, i) => (
            <span
              key={i}
              className="px-2.5 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300"
            >
              {val} ms
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
