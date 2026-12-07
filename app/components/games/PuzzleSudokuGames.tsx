"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Eraser, Lightbulb, Pencil, RotateCcw, Sparkles } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

/* ============================================================================
   18. BLOCK BLAST 10x10 PUZZLE
============================================================================ */
interface PieceShape {
  id: number
  cells: [number, number][]
  color: string
}

const PIECE_TEMPLATES: [number, number][][] = [
  [[0, 0]],
  [[0, 0], [0, 1]],
  [[0, 0], [1, 0]],
  [[0, 0], [0, 1], [0, 2]],
  [[0, 0], [1, 0], [2, 0]],
  [[0, 0], [0, 1], [1, 0], [1, 1]],
  [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 1]],
  [[0, 0], [0, 1], [1, 1], [1, 2]],
  [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [2, 1], [2, 2]],
  [[0, 0], [0, 1], [0, 2], [0, 3]],
  [[0, 0], [1, 0], [2, 0], [3, 0]],
]

const PIECE_COLORS = [
  "bg-cyan-500",
  "bg-blue-500",
  "bg-purple-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
]

function randomTray(): PieceShape[] {
  return Array.from({ length: 3 }).map((_, idx) => ({
    id: Date.now() + idx + Math.random(),
    cells: PIECE_TEMPLATES[Math.floor(Math.random() * PIECE_TEMPLATES.length)],
    color: PIECE_COLORS[Math.floor(Math.random() * PIECE_COLORS.length)],
  }))
}

function canPlacePiece(grid: (string | null)[][], piece: PieceShape, r0: number, c0: number): boolean {
  for (const [dr, dc] of piece.cells) {
    const r = r0 + dr
    const c = c0 + dc
    if (r < 0 || r >= 10 || c < 0 || c >= 10 || grid[r][c] !== null) return false
  }
  return true
}

function anyTrayMovePossible(grid: (string | null)[][], tray: (PieceShape | null)[]): boolean {
  for (const piece of tray) {
    if (!piece) continue
    for (let r = 0; r < 10; r += 1) {
      for (let c = 0; c < 10; c += 1) {
        if (canPlacePiece(grid, piece, r, c)) return true
      }
    }
  }
  return false
}

export function BlockBlastPuzzleGame({ onScore }: InteractiveGameProps) {
  const [grid, setGrid] = useState<(string | null)[][]>(() =>
    Array.from({ length: 10 }, () => Array<string | null>(10).fill(null))
  )
  const [tray, setTray] = useState<(PieceShape | null)[]>(() => randomTray())
  const [selectedSlot, setSelectedSlot] = useState<number>(0)
  const [hoverCell, setHoverCell] = useState<[number, number] | null>(null)
  const [score, setScore] = useState(0)
  const [linesClearedTotal, setLinesClearedTotal] = useState(0)
  const [clearToast, setClearToast] = useState<string | null>(null)
  const [gameOver, setGameOver] = useState(false)
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  const activePiece = tray[selectedSlot] || null

  const previewSet = useMemo(() => {
    const map = new Map<string, boolean>()
    if (!activePiece || !hoverCell) return map
    const [hr, hc] = hoverCell
    const valid = canPlacePiece(grid, activePiece, hr, hc)
    for (const [dr, dc] of activePiece.cells) {
      const r = hr + dr
      const c = hc + dc
      if (r >= 0 && r < 10 && c >= 0 && c < 10) {
        map.set(`${r}-${c}`, valid)
      }
    }
    return map
  }, [activePiece, hoverCell, grid])

  const reset = () => {
    setGrid(Array.from({ length: 10 }, () => Array<string | null>(10).fill(null)))
    setTray(randomTray())
    setSelectedSlot(0)
    setHoverCell(null)
    setScore(0)
    setLinesClearedTotal(0)
    setClearToast(null)
    setGameOver(false)
  }

  const placeAt = (r0: number, c0: number) => {
    if (gameOver || !activePiece) return
    if (!canPlacePiece(grid, activePiece, r0, c0)) {
      playGameSfx("fail")
      return
    }

    const nextGrid = grid.map((row) => [...row])
    for (const [dr, dc] of activePiece.cells) {
      nextGrid[r0 + dr][c0 + dc] = activePiece.color
    }

    // Check full rows and full columns simultaneously
    const fullRows: number[] = []
    const fullCols: number[] = []
    for (let r = 0; r < 10; r += 1) {
      if (nextGrid[r].every((cell) => cell !== null)) fullRows.push(r)
    }
    for (let c = 0; c < 10; c += 1) {
      if (nextGrid.every((row) => row[c] !== null)) fullCols.push(c)
    }

    for (const r of fullRows) nextGrid[r].fill(null)
    for (const c of fullCols) {
      for (let r = 0; r < 10; r += 1) nextGrid[r][c] = null
    }

    const linesCleared = fullRows.length + fullCols.length
    const comboPoints = linesCleared > 0 ? linesCleared * linesCleared * 100 : 0
    const earned = activePiece.cells.length * 10 + comboPoints
    const nextScore = score + earned
    setScore(nextScore)
    onScore?.(nextScore)

    if (linesCleared > 0) {
      setLinesClearedTotal((l) => l + linesCleared)
      setClearToast(`${linesCleared} Line${linesCleared > 1 ? "s" : ""} Cleared! +${comboPoints}`)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
      toastTimerRef.current = setTimeout(() => setClearToast(null), 900)
      playGameSfx("score")
    } else {
      playGameSfx("hop")
    }

    const nextTray = tray.map((p, i) => (i === selectedSlot ? null : p))
    const finalTray = nextTray.every((p) => p === null) ? randomTray() : nextTray
    setGrid(nextGrid)
    setTray(finalTray)
    setHoverCell(null)

    const nextAvailable = finalTray.findIndex((p) => p !== null)
    if (nextAvailable !== -1) setSelectedSlot(nextAvailable)

    if (!anyTrayMovePossible(nextGrid, finalTray)) {
      setGameOver(true)
      playGameSfx("fail")
    }
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2.5 text-xs font-bold">
        <span className="px-3.5 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300">
          Score: {score}
        </span>
        <span className="px-3.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300">
          Lines: {linesClearedTotal}
        </span>
        <button
          type="button"
          onClick={reset}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
        >
          <RotateCcw size={13} /> New Board
        </button>
      </div>

      {clearToast && (
        <div className="px-3 py-1 rounded-full bg-amber-500 text-slate-950 text-xs font-black shadow animate-bounce">
          {clearToast}
        </div>
      )}

      {/* 10x10 Grid */}
      <div
        onMouseLeave={() => setHoverCell(null)}
        className="w-full max-w-[360px] aspect-square p-2 rounded-2xl bg-slate-900 border border-slate-700 grid grid-cols-10 gap-1 shadow-xl select-none"
      >
        {grid.map((row, r) =>
          row.map((cell, c) => {
            const previewState = previewSet.get(`${r}-${c}`)
            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onMouseEnter={() => setHoverCell([r, c])}
                onClick={() => placeAt(r, c)}
                className={`rounded-md transition-colors ${
                  cell
                    ? `${cell} shadow-inner`
                    : previewState === true
                      ? "bg-emerald-400/70 ring-1 ring-emerald-300"
                      : previewState === false
                        ? "bg-rose-500/60 ring-1 ring-rose-300"
                        : "bg-slate-800 hover:bg-slate-700"
                }`}
              />
            )
          })
        )}
      </div>

      {/* 3-Piece Tray */}
      <div className="w-full max-w-[360px] grid grid-cols-3 gap-2.5">
        {tray.map((piece, idx) => {
          const isSelected = selectedSlot === idx && piece !== null
          if (!piece) {
            return (
              <div
                key={idx}
                className="h-20 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-center text-[11px] text-slate-400"
              >
                Placed
              </div>
            )
          }
          const maxR = Math.max(...piece.cells.map(([r]) => r)) + 1
          const maxC = Math.max(...piece.cells.map(([, c]) => c)) + 1
          return (
            <button
              key={piece.id}
              type="button"
              onClick={() => setSelectedSlot(idx)}
              className={`h-20 rounded-2xl border flex items-center justify-center p-2 transition-all ${
                isSelected
                  ? "bg-blue-50 dark:bg-blue-950/60 border-blue-500 ring-2 ring-blue-400/50 scale-105"
                  : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700"
              }`}
            >
              <div
                className="grid gap-1"
                style={{ gridTemplateColumns: `repeat(${maxC}, 14px)` }}
              >
                {Array.from({ length: maxR * maxC }).map((_, ci) => {
                  const rr = Math.floor(ci / maxC)
                  const cc = ci % maxC
                  const filled = piece.cells.some(([pr, pc]) => pr === rr && pc === cc)
                  return (
                    <span
                      key={ci}
                      className={`w-3.5 h-3.5 rounded-sm ${filled ? piece.color : "bg-transparent"}`}
                    />
                  )
                })}
              </div>
            </button>
          )
        })}
      </div>

      <p className="text-[11px] text-slate-500 dark:text-slate-400 text-center">
        Select a block shape below, then tap any cell on the 10×10 board to place and clear lines!
      </p>

      {gameOver && (
        <div className="px-4 py-2 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-600 dark:text-rose-300 text-sm font-extrabold">
          No Valid Moves Left! Final Score: {score}
        </div>
      )}
    </div>
  )
}

/* ============================================================================
   19. CLASSIC 9x9 SUDOKU
============================================================================ */
type Difficulty = "Easy" | "Medium" | "Hard"

function shuffleArr<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

function generateSudokuPuzzle(diff: Difficulty): {
  puzzle: number[][]
  solution: number[][]
} {
  const digits = shuffleArr([1, 2, 3, 4, 5, 6, 7, 8, 9])
  const rowBands = shuffleArr([0, 1, 2])
  const colStacks = shuffleArr([0, 1, 2])

  const rows: number[] = []
  for (const band of rowBands) {
    for (const r of shuffleArr([0, 1, 2])) rows.push(band * 3 + r)
  }
  const cols: number[] = []
  for (const stack of colStacks) {
    for (const c of shuffleArr([0, 1, 2])) cols.push(stack * 3 + c)
  }

  const solution: number[][] = rows.map((r) =>
    cols.map((c) => digits[(r * 3 + Math.floor(r / 3) + c) % 9])
  )

  const puzzle = solution.map((row) => [...row])
  const blanks = diff === "Easy" ? 36 : diff === "Medium" ? 45 : 53
  const positions = shuffleArr(Array.from({ length: 81 }, (_, idx) => idx))
  for (let i = 0; i < blanks; i += 1) {
    const pos = positions[i]
    puzzle[Math.floor(pos / 9)][pos % 9] = 0
  }

  return { puzzle, solution }
}

export function Sudoku9x9Game({ onScore }: InteractiveGameProps) {
  const [difficulty, setDifficulty] = useState<Difficulty>("Easy")
  const [{ initial, solution }, setPuzzleData] = useState(() => {
    const gen = generateSudokuPuzzle("Easy")
    return { initial: gen.puzzle, solution: gen.solution }
  })
  const [grid, setGrid] = useState<number[][]>(() => initial.map((r) => [...r]))
  const [notes, setNotes] = useState<string[][]>(() =>
    Array.from({ length: 9 }, () => Array<string>(9).fill(""))
  )
  const [selected, setSelected] = useState<[number, number] | null>([0, 0])
  const [noteMode, setNoteMode] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)
  const [won, setWon] = useState(false)

  useEffect(() => {
    if (won) return
    const timer = setInterval(() => setElapsed((t) => t + 1), 1000)
    return () => clearInterval(timer)
  }, [won])

  const startNew = (diff: Difficulty) => {
    const gen = generateSudokuPuzzle(diff)
    setDifficulty(diff)
    setPuzzleData({ initial: gen.puzzle, solution: gen.solution })
    setGrid(gen.puzzle.map((r) => [...r]))
    setNotes(Array.from({ length: 9 }, () => Array<string>(9).fill("")))
    setSelected([0, 0])
    setElapsed(0)
    setHintsUsed(0)
    setWon(false)
  }

  const conflicts = useMemo(() => {
    const bad = new Set<string>()
    for (let r = 0; r < 9; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        const val = grid[r][c]
        if (val === 0) continue
        for (let k = 0; k < 9; k += 1) {
          if (k !== c && grid[r][k] === val) bad.add(`${r}-${c}`)
          if (k !== r && grid[k][c] === val) bad.add(`${r}-${c}`)
        }
        const br = Math.floor(r / 3) * 3
        const bc = Math.floor(c / 3) * 3
        for (let rr = br; rr < br + 3; rr += 1) {
          for (let cc = bc; cc < bc + 3; cc += 1) {
            if ((rr !== r || cc !== c) && grid[rr][cc] === val) bad.add(`${r}-${c}`)
          }
        }
      }
    }
    return bad
  }, [grid])

  const enterNumber = useCallback(
    (num: number) => {
      if (!selected || won) return
      const [r, c] = selected
      if (initial[r][c] !== 0) return

      if (noteMode && num !== 0) {
        playGameSfx("click")
        setNotes((prev) =>
          prev.map((row, ri) =>
            row.map((val, ci) => {
              if (ri !== r || ci !== c) return val
              const str = String(num)
              return val.includes(str)
                ? val.replace(str, "")
                : `${val}${str}`.split("").sort().join("")
            })
          )
        )
        return
      }

      const next = grid.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? num : v)))
      setGrid(next)
      setNotes((prev) =>
        prev.map((row, ri) => row.map((v, ci) => (ri === r && ci === c ? "" : v)))
      )

      const isSolved = next.every((row, ri) => row.every((v, ci) => v === solution[ri][ci]))
      if (isSolved) {
        setWon(true)
        playGameSfx("win")
        const base = difficulty === "Hard" ? 1200 : difficulty === "Medium" ? 850 : 600
        const finalScore = Math.max(150, base - elapsed - hintsUsed * 50)
        onScore?.(finalScore)
      } else {
        playGameSfx("click")
      }
    },
    [selected, won, initial, noteMode, grid, solution, difficulty, elapsed, hintsUsed, onScore]
  )

  // Keyboard support for desktop Sudoku (1-9, Backspace/Delete, Arrow keys)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (won) return
      if (e.key >= "1" && e.key <= "9") {
        enterNumber(Number(e.key))
      } else if (e.key === "Backspace" || e.key === "Delete" || e.key === "0") {
        enterNumber(0)
      } else if (selected && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault()
        const [r, c] = selected
        const nr = e.key === "ArrowUp" ? Math.max(0, r - 1) : e.key === "ArrowDown" ? Math.min(8, r + 1) : r
        const nc = e.key === "ArrowLeft" ? Math.max(0, c - 1) : e.key === "ArrowRight" ? Math.min(8, c + 1) : c
        setSelected([nr, nc])
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [won, selected, enterNumber])

  const useHint = () => {
    if (!selected || won) return
    const [r, c] = selected
    if (initial[r][c] !== 0 || grid[r][c] === solution[r][c]) return
    setHintsUsed((h) => h + 1)
    enterNumber(solution[r][c])
  }

  const activeDigit = selected ? grid[selected[0]][selected[1]] : 0

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        {(["Easy", "Medium", "Hard"] as Difficulty[]).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => startNew(d)}
            className={`px-3 py-1.5 rounded-xl border ${
              difficulty === d
                ? "bg-blue-600 text-white border-blue-500"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
          >
            {d}
          </button>
        ))}
        <span className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-mono">
          {Math.floor(elapsed / 60)}:{String(elapsed % 60).padStart(2, "0")}
        </span>
        <button
          type="button"
          onClick={() => startNew(difficulty)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
        >
          <RotateCcw size={13} /> New
        </button>
      </div>

      {/* 9x9 Sudoku Grid */}
      <div className="w-full max-w-[380px] aspect-square grid grid-cols-9 border-2 border-slate-700 dark:border-slate-400 rounded-xl overflow-hidden shadow-xl select-none">
        {grid.map((row, r) =>
          row.map((val, c) => {
            const isFixed = initial[r][c] !== 0
            const isSelected = selected?.[0] === r && selected?.[1] === c
            const isPeer =
              selected &&
              (selected[0] === r ||
                selected[1] === c ||
                (Math.floor(selected[0] / 3) === Math.floor(r / 3) &&
                  Math.floor(selected[1] / 3) === Math.floor(c / 3)))
            const sameDigit = activeDigit !== 0 && val === activeDigit
            const isBad = conflicts.has(`${r}-${c}`)

            return (
              <button
                key={`${r}-${c}`}
                type="button"
                onClick={() => setSelected([r, c])}
                className={`relative aspect-square flex items-center justify-center text-sm sm:text-base font-extrabold border-slate-300 dark:border-slate-700 ${
                  c % 3 === 2 && c !== 8 ? "border-r-2 border-r-slate-700 dark:border-r-slate-400" : "border-r"
                } ${
                  r % 3 === 2 && r !== 8 ? "border-b-2 border-b-slate-700 dark:border-b-slate-400" : "border-b"
                } ${
                  isSelected
                    ? "bg-blue-600 text-white"
                    : isBad
                      ? "bg-rose-100 dark:bg-rose-950/70 text-rose-600 dark:text-rose-300"
                      : sameDigit
                        ? "bg-blue-200 dark:bg-blue-900/70 text-blue-900 dark:text-blue-200"
                        : isPeer
                          ? "bg-slate-100 dark:bg-slate-800/90"
                          : "bg-white dark:bg-slate-900"
                } ${
                  !isSelected && !isBad && isFixed
                    ? "text-slate-900 dark:text-white"
                    : !isSelected && !isBad
                      ? "text-blue-600 dark:text-cyan-400"
                      : ""
                }`}
              >
                {val !== 0 ? (
                  val
                ) : notes[r][c] ? (
                  <span className="text-[8px] leading-tight text-slate-400 px-0.5 break-all">
                    {notes[r][c]}
                  </span>
                ) : null}
              </button>
            )
          })
        )}
      </div>

      {/* Number Pad + Tools */}
      <div className="w-full max-w-[380px] space-y-2.5">
        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => enterNumber(n)}
              className="py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white border border-slate-200 dark:border-slate-700 text-sm font-extrabold text-slate-900 dark:text-white transition-colors"
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => enterNumber(0)}
            className="py-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 text-rose-600 dark:text-rose-300 flex items-center justify-center"
            aria-label="Erase cell"
            title="Erase"
          >
            <Eraser size={16} />
          </button>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setNoteMode((v) => !v)}
            className={`flex-1 py-2 rounded-xl text-xs font-bold border inline-flex items-center justify-center gap-1.5 ${
              noteMode
                ? "bg-amber-500 text-slate-950 border-amber-400"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700"
            }`}
          >
            <Pencil size={13} /> Notes: {noteMode ? "ON" : "OFF"}
          </button>
          <button
            type="button"
            onClick={useHint}
            className="flex-1 py-2 rounded-xl text-xs font-bold bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 inline-flex items-center justify-center gap-1.5"
          >
            <Lightbulb size={13} /> Reveal Hint
          </button>
        </div>
      </div>

      {won && (
        <div className="px-4 py-2 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-sm font-extrabold flex items-center gap-2">
          <Sparkles size={16} />
          <span>Sudoku Solved! Clean logic!</span>
        </div>
      )}
    </div>
  )
}
