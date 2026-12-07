"use client"

import React, { useState, useEffect, useCallback, useRef } from "react"
import { RotateCcw, Flag, Trophy, Cpu, Users, Undo2 } from "lucide-react"
import { playGameSfx } from "./gameSfx"

export interface InteractiveGameProps {
  onScore?: (score: number) => void
}

/* ============================================================================
   1. TIC-TAC-TOE VS SMART AI / 2-PLAYER
============================================================================ */
const WIN_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

function findTttWinner(board: (string | null)[]) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] }
    }
  }
  return null
}

function minimaxTtt(board: (string | null)[], isMax: boolean): number {
  const res = findTttWinner(board)
  if (res?.winner === "O") return 10
  if (res?.winner === "X") return -10
  if (board.every(Boolean)) return 0

  let best = isMax ? -Infinity : Infinity
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = isMax ? "O" : "X"
      const score = minimaxTtt(board, !isMax)
      board[i] = null
      best = isMax ? Math.max(best, score) : Math.min(best, score)
    }
  }
  return best
}

export function TicTacToeGame({ onScore }: InteractiveGameProps) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null))
  const [xTurn, setXTurn] = useState(true)
  const [mode, setMode] = useState<"hard" | "casual" | "2p">("hard")
  const [wins, setWins] = useState(0)
  const [draws, setDraws] = useState(0)

  const winInfo = findTttWinner(board)
  const isDraw = !winInfo && board.every(Boolean)
  const vsAi = mode !== "2p"

  useEffect(() => {
    if (vsAi && !xTurn && !winInfo && !isDraw) {
      const timer = setTimeout(() => {
        const next = [...board]
        const emptyIndices = next.map((v, idx) => (!v ? idx : -1)).filter((i) => i !== -1)
        let chosen = -1

        if (mode === "casual" && Math.random() < 0.45 && emptyIndices.length > 0) {
          chosen = emptyIndices[Math.floor(Math.random() * emptyIndices.length)]
        } else {
          let bestVal = -Infinity
          for (const i of emptyIndices) {
            next[i] = "O"
            const val = minimaxTtt(next, false)
            next[i] = null
            if (val > bestVal) {
              bestVal = val
              chosen = i
            }
          }
        }

        if (chosen !== -1) {
          next[chosen] = "O"
          setBoard(next)
          setXTurn(true)
          const aiWin = findTttWinner(next)
          if (aiWin) playGameSfx("fail")
          else if (next.every(Boolean)) {
            setDraws((d) => d + 1)
            playGameSfx("click")
          } else {
            playGameSfx("click")
          }
        }
      }, 280)
      return () => clearTimeout(timer)
    }
  }, [board, xTurn, vsAi, mode, winInfo, isDraw])

  const handleClick = (idx: number) => {
    if (board[idx] || winInfo || isDraw) return
    if (vsAi && !xTurn) return
    const next = [...board]
    next[idx] = xTurn ? "X" : "O"
    setBoard(next)
    const result = findTttWinner(next)
    if (result?.winner === "X") {
      const nextWins = wins + 1
      setWins(nextWins)
      onScore?.(nextWins * 100)
      playGameSfx("win")
    } else if (result?.winner === "O") {
      playGameSfx("win")
    } else if (next.every(Boolean)) {
      setDraws((d) => d + 1)
      playGameSfx("click")
    } else {
      playGameSfx("click")
    }
    setXTurn(!xTurn)
  }

  const reset = (nextMode: "hard" | "casual" | "2p" = mode) => {
    setMode(nextMode)
    setBoard(Array(9).fill(null))
    setXTurn(true)
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => reset("casual")}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === "casual"
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }`}
        >
          <Cpu size={14} /> Casual AI
        </button>
        <button
          type="button"
          onClick={() => reset("hard")}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === "hard"
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }`}
        >
          <Cpu size={14} /> Unbeatable AI
        </button>
        <button
          type="button"
          onClick={() => reset("2p")}
          className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === "2p"
              ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
              : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
          }`}
        >
          <Users size={14} /> 2 Players
        </button>
        <span className="px-3 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
          Wins: {wins} • Draws: {draws}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 p-3 rounded-3xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-inner">
        {board.map((cell, i) => {
          const isWinning = winInfo?.line.includes(i)
          return (
            <button
              key={i}
              type="button"
              onClick={() => handleClick(i)}
              className={`w-20 h-20 sm:w-24 sm:h-24 rounded-2xl text-3xl sm:text-4xl font-black flex items-center justify-center transition-all active:scale-95 ${
                isWinning
                  ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30"
                  : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 shadow-sm"
              } ${cell === "X" && !isWinning ? "text-blue-600 dark:text-cyan-400" : ""} ${
                cell === "O" && !isWinning ? "text-rose-500 dark:text-pink-400" : ""
              }`}
            >
              {cell}
            </button>
          )
        })}
      </div>

      <div className="flex items-center gap-4">
        <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
          {winInfo
            ? `Winner: Player ${winInfo.winner}!`
            : isDraw
              ? "Draw Match!"
              : vsAi
                ? xTurn
                  ? "Your Turn (X)"
                  : "AI Thinking..."
                : `Turn: Player ${xTurn ? "X" : "O"}`}
        </p>
        <button
          type="button"
          onClick={() => reset(mode)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold hover:opacity-90"
        >
          <RotateCcw size={13} /> New Round
        </button>
      </div>
    </div>
  )
}

/* ============================================================================
   2. MEMORY CARD MATCH (4x4)
============================================================================ */
const DECK_ICONS = ["⚡", "🚀", "🧠", "🔐", "💎", "🔥", "🎯", "📱"]

function createShuffledDeck() {
  return [...DECK_ICONS, ...DECK_ICONS]
    .sort(() => Math.random() - 0.5)
    .map((symbol, idx) => ({ id: idx, symbol }))
}

export function MemoryMatchGame({ onScore }: InteractiveGameProps) {
  const [cards, setCards] = useState(() =>
    [...DECK_ICONS, ...DECK_ICONS].map((symbol, idx) => ({ id: idx, symbol }))
  )
  const [flipped, setFlipped] = useState<number[]>([])
  const [matched, setMatched] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [started, setStarted] = useState(false)
  const [locked, setLocked] = useState(false)

  useEffect(() => {
    setCards(createShuffledDeck())
  }, [])

  const isWon = matched.length === 16

  useEffect(() => {
    if (!started || isWon) return
    const timer = setInterval(() => setElapsed((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [started, isWon])

  const flipCard = (idx: number) => {
    if (locked || flipped.includes(idx) || matched.includes(idx)) return
    if (!started) setStarted(true)
    playGameSfx("click")
    const nextFlipped = [...flipped, idx]
    setFlipped(nextFlipped)

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1
      setMoves(nextMoves)
      setLocked(true)
      const [first, second] = nextFlipped
      if (cards[first].symbol === cards[second].symbol) {
        const nextMatched = [...matched, first, second]
        setMatched(nextMatched)
        setFlipped([])
        setLocked(false)
        if (nextMatched.length === 16) {
          playGameSfx("win")
          onScore?.(Math.max(150, 1400 - nextMoves * 40 - elapsed * 3))
        } else {
          playGameSfx("score")
        }
      } else {
        setTimeout(() => {
          setFlipped([])
          setLocked(false)
        }, 620)
      }
    }
  }

  const reset = () => {
    setCards(createShuffledDeck())
    setFlipped([])
    setMatched([])
    setMoves(0)
    setElapsed(0)
    setStarted(false)
    setLocked(false)
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          Moves: {moves}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono">
          {elapsed}s
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
          Pairs: {matched.length / 2} / 8
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
        >
          <RotateCcw size={13} /> Shuffle
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
        {cards.map((card, i) => {
          const revealed = flipped.includes(i) || matched.includes(i)
          const done = matched.includes(i)
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flipCard(i)}
              className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl text-2xl sm:text-3xl font-bold flex items-center justify-center transition-all duration-300 active:scale-95 ${
                done
                  ? "bg-emerald-500/20 border-2 border-emerald-500 text-slate-900 dark:text-white"
                  : revealed
                    ? "bg-white dark:bg-slate-800 border-2 border-blue-500 shadow-md"
                    : "bg-gradient-to-br from-indigo-600 to-purple-600 text-white/80 shadow-md hover:scale-105"
              }`}
              aria-label={revealed ? card.symbol : "Hidden card"}
            >
              {revealed ? card.symbol : "?"}
            </button>
          )
        })}
      </div>

      {isWon && (
        <div className="px-4 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-sm font-extrabold flex items-center gap-2">
          <Trophy size={16} /> Cleared in {moves} moves!
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   3. MINESWEEPER CLASSIC (8x8, 10 MINES)
============================================================================ */
interface MineCell {
  mine: boolean
  revealed: boolean
  flagged: boolean
  adjacent: number
}

function buildMineGrid(safeIndex: number): MineCell[] {
  const cells: MineCell[] = Array.from({ length: 64 }, () => ({
    mine: false,
    revealed: false,
    flagged: false,
    adjacent: 0,
  }))
  let placed = 0
  while (placed < 10) {
    const idx = Math.floor(Math.random() * 64)
    if (idx !== safeIndex && !cells[idx].mine) {
      cells[idx].mine = true
      placed++
    }
  }
  for (let i = 0; i < 64; i++) {
    if (cells[i].mine) continue
    const r = Math.floor(i / 8)
    const c = i % 8
    let count = 0
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        const nr = r + dr
        const nc = c + dc
        if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && cells[nr * 8 + nc].mine) {
          count++
        }
      }
    }
    cells[i].adjacent = count
  }
  return cells
}

const MINE_NUMBER_COLORS: Record<number, string> = {
  1: "text-blue-600 dark:text-blue-400",
  2: "text-emerald-600 dark:text-emerald-400",
  3: "text-rose-600 dark:text-rose-400",
  4: "text-indigo-700 dark:text-indigo-400",
  5: "text-amber-600 dark:text-amber-400",
  6: "text-cyan-600 dark:text-cyan-400",
  7: "text-purple-600 dark:text-purple-400",
  8: "text-slate-900 dark:text-slate-200",
}

export function MinesweeperGame({ onScore }: InteractiveGameProps) {
  const [grid, setGrid] = useState<MineCell[]>(() =>
    Array.from({ length: 64 }, () => ({
      mine: false,
      revealed: false,
      flagged: false,
      adjacent: 0,
    }))
  )
  const [initialized, setInitialized] = useState(false)
  const [flagMode, setFlagMode] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [status, setStatus] = useState<"playing" | "won" | "lost">("playing")

  useEffect(() => {
    if (!initialized || status !== "playing") return
    const timer = setInterval(() => setElapsed((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [initialized, status])

  const floodReveal = (cells: MineCell[], start: number) => {
    const stack = [start]
    while (stack.length > 0) {
      const idx = stack.pop()!
      if (cells[idx].revealed || cells[idx].flagged) continue
      cells[idx].revealed = true
      if (cells[idx].adjacent === 0 && !cells[idx].mine) {
        const r = Math.floor(idx / 8)
        const c = idx % 8
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr
            const nc = c + dc
            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
              const nextIdx = nr * 8 + nc
              if (!cells[nextIdx].revealed) stack.push(nextIdx)
            }
          }
        }
      }
    }
  }

  const handleCellClick = (idx: number) => {
    if (status !== "playing") return
    if (flagMode && initialized) {
      toggleFlag(idx)
      return
    }
    let next = grid.map((c) => ({ ...c }))
    if (!initialized) {
      next = buildMineGrid(idx)
      setInitialized(true)
    }
    if (next[idx].flagged || next[idx].revealed) return
    if (next[idx].mine) {
      next.forEach((c) => {
        if (c.mine) c.revealed = true
      })
      setGrid(next)
      setStatus("lost")
      playGameSfx("fail")
      return
    }
    floodReveal(next, idx)
    const safeRevealed = next.filter((c) => c.revealed && !c.mine).length
    if (safeRevealed === 54) {
      setStatus("won")
      playGameSfx("win")
      onScore?.(Math.max(400, 800 - elapsed * 2))
    } else {
      playGameSfx("click")
      onScore?.(safeRevealed * 10)
    }
    setGrid(next)
  }

  const toggleFlag = (idx: number, e?: React.MouseEvent) => {
    e?.preventDefault()
    if (!initialized || status !== "playing" || grid[idx].revealed) return
    const next = grid.map((c, i) => (i === idx ? { ...c, flagged: !c.flagged } : c))
    playGameSfx("click")
    setGrid(next)
  }

  const reset = () => {
    setGrid(
      Array.from({ length: 64 }, () => ({
        mine: false,
        revealed: false,
        flagged: false,
        adjacent: 0,
      }))
    )
    setInitialized(false)
    setElapsed(0)
    setStatus("playing")
  }

  const flaggedCount = grid.filter((c) => c.flagged).length

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          💣 {Math.max(0, 10 - flaggedCount)}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono">
          {elapsed}s
        </span>
        <button
          type="button"
          onClick={() => setFlagMode((p) => !p)}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${
            flagMode
              ? "bg-amber-500 text-white border-amber-400 shadow-sm"
              : "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
          }`}
        >
          <Flag size={13} /> {flagMode ? "Flag Mode ON" : "Tap = Dig"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      <div className="grid grid-cols-8 gap-1 p-2 rounded-2xl bg-slate-200 dark:bg-slate-950 border border-slate-300 dark:border-slate-800">
        {grid.map((cell, i) => (
          <button
            key={i}
            type="button"
            onClick={() => handleCellClick(i)}
            onContextMenu={(e) => toggleFlag(i, e)}
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-lg text-xs sm:text-sm font-black flex items-center justify-center transition-colors ${
              cell.revealed
                ? cell.mine
                  ? "bg-rose-600 text-white"
                  : `bg-white dark:bg-slate-800 ${MINE_NUMBER_COLORS[cell.adjacent] || ""}`
                : cell.flagged
                  ? "bg-amber-400 text-slate-900"
                  : "bg-slate-400/70 dark:bg-slate-700 hover:bg-blue-400/70"
            }`}
          >
            {cell.revealed
              ? cell.mine
                ? "💣"
                : cell.adjacent > 0
                  ? cell.adjacent
                  : ""
              : cell.flagged
                ? "🚩"
                : ""}
          </button>
        ))}
      </div>

      {status !== "playing" && (
        <p
          className={`text-sm font-extrabold ${
            status === "won" ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"
          }`}
        >
          {status === "won" ? "Board Cleared! Perfect Logic!" : "Boom! Hit a Hidden Mine."}
        </p>
      )}
    </div>
  )
}

/* ============================================================================
   4. 2048 SLIDING PUZZLE
============================================================================ */
function spawnTile(board: number[]): number[] {
  const empty = board.map((v, i) => (v === 0 ? i : -1)).filter((i) => i !== -1)
  if (empty.length === 0) return board
  const pick = empty[Math.floor(Math.random() * empty.length)]
  const copy = [...board]
  copy[pick] = Math.random() < 0.9 ? 2 : 4
  return copy
}

function slideLine(line: number[]): { next: number[]; gained: number } {
  const compact = line.filter((v) => v !== 0)
  let gained = 0
  for (let i = 0; i < compact.length - 1; i++) {
    if (compact[i] === compact[i + 1]) {
      compact[i] *= 2
      gained += compact[i]
      compact[i + 1] = 0
    }
  }
  const merged = compact.filter((v) => v !== 0)
  while (merged.length < 4) merged.push(0)
  return { next: merged, gained }
}

const TILE_COLORS: Record<number, string> = {
  0: "bg-slate-200/70 dark:bg-slate-800/80 text-transparent",
  2: "bg-white dark:bg-slate-700 text-slate-900 dark:text-white",
  4: "bg-amber-100 dark:bg-amber-900/60 text-slate-900 dark:text-amber-100",
  8: "bg-orange-400 text-white",
  16: "bg-orange-500 text-white",
  32: "bg-rose-500 text-white",
  64: "bg-red-600 text-white",
  128: "bg-amber-400 text-slate-950",
  256: "bg-yellow-500 text-slate-950",
  512: "bg-emerald-500 text-white",
  1024: "bg-cyan-600 text-white",
  2048: "bg-indigo-600 text-white",
}

function has2048MovesLeft(board: number[]): boolean {
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 4; c++) {
      const val = board[r * 4 + c]
      if (val === 0) return true
      if (c < 3 && board[r * 4 + c + 1] === val) return true
      if (r < 3 && board[(r + 1) * 4 + c] === val) return true
    }
  }
  return false
}

export function Puzzle2048Game({ onScore }: InteractiveGameProps) {
  const [board, setBoard] = useState<number[]>(() => [
    2, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
  ])
  const [score, setScore] = useState(0)
  const [history, setHistory] = useState<{ board: number[]; score: number } | null>(null)
  const [won2048, setWon2048] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const boardRef = useRef<number[]>(board)
  const scoreRef = useRef<number>(0)
  const touchStart = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const fresh = spawnTile(spawnTile(Array(16).fill(0)))
    boardRef.current = fresh
    setBoard(fresh)
  }, [])

  const move = useCallback(
    (dir: "left" | "right" | "up" | "down") => {
      if (gameOver) return
      const prev = boardRef.current
      const next = [...prev]
      let gainedTotal = 0
      for (let i = 0; i < 4; i++) {
        const indices =
          dir === "left"
            ? [i * 4, i * 4 + 1, i * 4 + 2, i * 4 + 3]
            : dir === "right"
              ? [i * 4 + 3, i * 4 + 2, i * 4 + 1, i * 4]
              : dir === "up"
                ? [i, i + 4, i + 8, i + 12]
                : [i + 12, i + 8, i + 4, i]

        const line = indices.map((idx) => prev[idx])
        const { next: slid, gained } = slideLine(line)
        gainedTotal += gained
        indices.forEach((idx, k) => {
          next[idx] = slid[k]
        })
      }
      const changed = next.some((v, idx) => v !== prev[idx])
      if (!changed) return

      setHistory({ board: [...prev], score: scoreRef.current })
      const spawned = spawnTile(next)
      boardRef.current = spawned
      setBoard(spawned)

      if (gainedTotal > 0) {
        scoreRef.current += gainedTotal
        setScore(scoreRef.current)
        onScore?.(scoreRef.current)
        playGameSfx("score")
      } else {
        playGameSfx("click")
      }

      if (!won2048 && spawned.some((v) => v >= 2048)) {
        setWon2048(true)
        playGameSfx("win")
      }

      if (!has2048MovesLeft(spawned)) {
        setGameOver(true)
        playGameSfx("fail")
      }
    },
    [onScore, gameOver, won2048]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        move("left")
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        move("right")
      } else if (e.key === "ArrowUp") {
        e.preventDefault()
        move("up")
      } else if (e.key === "ArrowDown") {
        e.preventDefault()
        move("down")
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [move])

  const undo = () => {
    if (!history) return
    boardRef.current = history.board
    scoreRef.current = history.score
    setBoard(history.board)
    setScore(history.score)
    setGameOver(false)
    setHistory(null)
    playGameSfx("click")
  }

  const reset = () => {
    const fresh = spawnTile(spawnTile(Array(16).fill(0)))
    boardRef.current = fresh
    scoreRef.current = 0
    setBoard(fresh)
    setScore(0)
    setHistory(null)
    setWon2048(false)
    setGameOver(false)
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
        <span className="px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
          Score: {score}
        </span>
        <button
          type="button"
          onClick={undo}
          disabled={!history}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 disabled:opacity-40"
        >
          <Undo2 size={13} /> Undo
        </button>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white"
        >
          <RotateCcw size={13} /> New Game
        </button>
      </div>

      <div className="relative">
        <div
          onTouchStart={(e) => {
            touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
          }}
          onTouchEnd={(e) => {
            if (!touchStart.current) return
            const dx = e.changedTouches[0].clientX - touchStart.current.x
            const dy = e.changedTouches[0].clientY - touchStart.current.y
            touchStart.current = null
            if (Math.abs(dx) < 20 && Math.abs(dy) < 20) return
            if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "right" : "left")
            else move(dy > 0 ? "down" : "up")
          }}
          className="grid grid-cols-4 gap-2 p-2.5 rounded-2xl bg-slate-300/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 touch-none"
        >
          {board.map((val, idx) => (
            <div
              key={idx}
              className={`w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-xl flex items-center justify-center text-lg sm:text-xl font-black transition-all ${
                TILE_COLORS[val] || "bg-purple-700 text-white"
              }`}
            >
              {val > 0 ? val : ""}
            </div>
          ))}
        </div>

        {gameOver && (
          <div className="absolute inset-0 rounded-2xl bg-slate-950/75 backdrop-blur-[2px] flex flex-col items-center justify-center p-4 text-center text-white">
            <p className="text-xl font-black mb-1">No Moves Left!</p>
            <p className="text-xs text-slate-300 mb-4">Final Score: {score}</p>
            <button
              type="button"
              onClick={reset}
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-extrabold"
            >
              Try Again
            </button>
          </div>
        )}
      </div>

      {won2048 && !gameOver && (
        <div className="px-4 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-600 dark:text-emerald-300 text-xs font-extrabold">
          2048 Tile Forged! Keep merging for 4096+
        </div>
      )}

      <div className="grid grid-cols-3 gap-2 w-40">
        <div />
        <button
          type="button"
          onClick={() => move("up")}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-500 hover:text-white"
        >
          ↑
        </button>
        <div />
        <button
          type="button"
          onClick={() => move("left")}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-500 hover:text-white"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => move("down")}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-500 hover:text-white"
        >
          ↓
        </button>
        <button
          type="button"
          onClick={() => move("right")}
          className="py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-blue-500 hover:text-white"
        >
          →
        </button>
      </div>
    </div>
  )
}

/* ============================================================================
   5. 15-TILE SLIDING PUZZLE (GUARANTEED SOLVABLE)
============================================================================ */
function createSolvable15(): number[] {
  const board = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0]
  let emptyIdx = 15
  for (let step = 0; step < 120; step++) {
    const r = Math.floor(emptyIdx / 4)
    const c = emptyIdx % 4
    const neighbors: number[] = []
    if (r > 0) neighbors.push(emptyIdx - 4)
    if (r < 3) neighbors.push(emptyIdx + 4)
    if (c > 0) neighbors.push(emptyIdx - 1)
    if (c < 3) neighbors.push(emptyIdx + 1)
    const swapIdx = neighbors[Math.floor(Math.random() * neighbors.length)]
    ;[board[emptyIdx], board[swapIdx]] = [board[swapIdx], board[emptyIdx]]
    emptyIdx = swapIdx
  }
  return board
}

export function Sliding15PuzzleGame({ onScore }: InteractiveGameProps) {
  const [tiles, setTiles] = useState<number[]>([
    1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 0, 15,
  ])
  const [moves, setMoves] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    setTiles(createSolvable15())
  }, [])

  const solved = tiles.every((v, idx) => (idx === 15 ? v === 0 : v === idx + 1))

  useEffect(() => {
    if (!started || solved) return
    const timer = setInterval(() => setElapsed((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [started, solved])

  const clickTile = useCallback(
    (idx: number) => {
      if (solved) return
      const emptyIdx = tiles.indexOf(0)
      const r1 = Math.floor(idx / 4)
      const c1 = idx % 4
      const r2 = Math.floor(emptyIdx / 4)
      const c2 = emptyIdx % 4
      if (Math.abs(r1 - r2) + Math.abs(c1 - c2) !== 1) return

      if (!started) setStarted(true)
      const next = [...tiles]
      ;[next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]]
      const nextMoves = moves + 1
      setTiles(next)
      setMoves(nextMoves)
      if (next.every((v, i) => (i === 15 ? v === 0 : v === i + 1))) {
        playGameSfx("win")
        onScore?.(Math.max(150, 1600 - nextMoves * 8 - elapsed * 2))
      } else {
        playGameSfx("hop")
      }
    },
    [tiles, moves, solved, started, elapsed, onScore]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (solved) return
      const emptyIdx = tiles.indexOf(0)
      const r = Math.floor(emptyIdx / 4)
      const c = emptyIdx % 4
      let target = -1
      if (e.key === "ArrowUp" && r < 3) target = (r + 1) * 4 + c
      else if (e.key === "ArrowDown" && r > 0) target = (r - 1) * 4 + c
      else if (e.key === "ArrowLeft" && c < 3) target = r * 4 + (c + 1)
      else if (e.key === "ArrowRight" && c > 0) target = r * 4 + (c - 1)
      if (target !== -1) {
        e.preventDefault()
        clickTile(target)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [tiles, solved, clickTile])

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-2.5 text-xs font-bold">
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
          Moves: {moves}
        </span>
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono">
          {elapsed}s
        </span>
        <button
          type="button"
          onClick={() => {
            setTiles(createSolvable15())
            setMoves(0)
            setElapsed(0)
            setStarted(false)
          }}
          className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-emerald-600 text-white"
        >
          <RotateCcw size={13} /> Shuffle
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2 p-2.5 rounded-2xl bg-slate-200 dark:bg-slate-950 border border-slate-300 dark:border-slate-800">
        {tiles.map((val, idx) => {
          const isInSpot = val !== 0 && val === idx + 1
          return (
            <button
              key={idx}
              type="button"
              disabled={val === 0}
              onClick={() => clickTile(idx)}
              className={`w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-xl text-lg font-black flex items-center justify-center transition-all ${
                val === 0
                  ? "bg-transparent cursor-default"
                  : isInSpot
                    ? "bg-emerald-600 text-white shadow-md"
                    : "bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 shadow-sm hover:border-blue-500"
              }`}
            >
              {val > 0 ? val : ""}
            </button>
          )
        })}
      </div>

      {solved && (
        <div className="text-sm font-extrabold text-emerald-600 dark:text-emerald-400">
          Puzzle Solved in {moves} moves!
        </div>
      )}
    </div>
  )
}
