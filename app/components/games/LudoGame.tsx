"use client"

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { Bot, RotateCcw, Sparkles, Trophy, User } from "lucide-react"
import type { InteractiveGameProps } from "./BoardGames"
import { playGameSfx } from "./gameSfx"

type PlayerColor = "red" | "green" | "yellow" | "blue"
type LudoMode = "1v1-ai" | "4p-ai" | "pass-2p" | "pass-4p"

// 52 outer track coordinates [row, col] on a 15x15 classic Ludo grid (clockwise from Red entry)
const OUTER_TRACK: [number, number][] = [
  // Red arm top (left -> right): idx 0..4
  [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  // Top arm left col (bottom -> top): idx 5..10
  [5, 6], [4, 6], [3, 6], [2, 6], [1, 6], [0, 6],
  // Top bridge: idx 11..12
  [0, 7], [0, 8],
  // Top arm right col (top -> bottom): idx 13..17
  [1, 8], [2, 8], [3, 8], [4, 8], [5, 8],
  // Right arm top row (left -> right): idx 18..23
  [6, 9], [6, 10], [6, 11], [6, 12], [6, 13], [6, 14],
  // Right bridge: idx 24..25
  [7, 14], [8, 14],
  // Right arm bottom row (right -> left): idx 26..30
  [8, 13], [8, 12], [8, 11], [8, 10], [8, 9],
  // Bottom arm right col (top -> bottom): idx 31..36
  [9, 8], [10, 8], [11, 8], [12, 8], [13, 8], [14, 8],
  // Bottom bridge: idx 37..38
  [14, 7], [14, 6],
  // Bottom arm left col (bottom -> top): idx 39..43
  [13, 6], [12, 6], [11, 6], [10, 6], [9, 6],
  // Left arm bottom row (right -> left): idx 44..49
  [8, 5], [8, 4], [8, 3], [8, 2], [8, 1], [8, 0],
  // Left bridge: idx 50..51
  [7, 0], [6, 0],
]

const START_INDEX: Record<PlayerColor, number> = {
  red: 0,
  green: 13,
  yellow: 26,
  blue: 39,
}

const HOME_STRETCH: Record<PlayerColor, [number, number][]> = {
  red: [[7, 1], [7, 2], [7, 3], [7, 4], [7, 5]],
  green: [[1, 7], [2, 7], [3, 7], [4, 7], [5, 7]],
  yellow: [[7, 13], [7, 12], [7, 11], [7, 10], [7, 9]],
  blue: [[13, 7], [12, 7], [11, 7], [10, 7], [9, 7]],
}

const SAFE_TRACK_INDICES = new Set([0, 8, 13, 21, 26, 34, 39, 47])

const TRACK_LOOKUP = new Map<string, number>()
OUTER_TRACK.forEach(([r, c], idx) => {
  TRACK_LOOKUP.set(`${r}-${c}`, idx)
})

const COLOR_META: Record<
  PlayerColor,
  {
    label: string
    yardBg: string
    yardRing: string
    tokenGrad: string
    badgeBg: string
    text: string
  }
> = {
  red: {
    label: "Red",
    yardBg: "bg-rose-600",
    yardRing: "border-rose-500",
    tokenGrad: "from-rose-400 via-rose-500 to-red-700",
    badgeBg: "bg-rose-500/15 border-rose-500/40 text-rose-600 dark:text-rose-400",
    text: "text-rose-500",
  },
  green: {
    label: "Green",
    yardBg: "bg-emerald-600",
    yardRing: "border-emerald-500",
    tokenGrad: "from-emerald-400 via-emerald-500 to-green-700",
    badgeBg: "bg-emerald-500/15 border-emerald-500/40 text-emerald-600 dark:text-emerald-400",
    text: "text-emerald-500",
  },
  yellow: {
    label: "Yellow",
    yardBg: "bg-amber-400",
    yardRing: "border-amber-400",
    tokenGrad: "from-yellow-300 via-amber-400 to-amber-600",
    badgeBg: "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-400",
    text: "text-amber-500",
  },
  blue: {
    label: "Blue",
    yardBg: "bg-blue-600",
    yardRing: "border-blue-500",
    tokenGrad: "from-sky-400 via-blue-500 to-indigo-700",
    badgeBg: "bg-blue-500/15 border-blue-500/40 text-blue-600 dark:text-blue-400",
    text: "text-blue-500",
  },
}

type TokenMap = Record<PlayerColor, number[]>

const INITIAL_TOKENS: TokenMap = {
  red: [-1, -1, -1, -1],
  green: [-1, -1, -1, -1],
  yellow: [-1, -1, -1, -1],
  blue: [-1, -1, -1, -1],
}

function cloneTokens(src: TokenMap): TokenMap {
  return {
    red: [...src.red],
    green: [...src.green],
    yellow: [...src.yellow],
    blue: [...src.blue],
  }
}

function getMovableTokenIndices(steps: number[], roll: number): number[] {
  const valid: number[] = []
  steps.forEach((step, idx) => {
    if (step === -1 && roll === 6) valid.push(idx)
    else if (step >= 0 && step < 56 && step + roll <= 56) valid.push(idx)
  })
  return valid
}

function getTrackCoord(color: PlayerColor, step: number): [number, number] | null {
  if (step >= 0 && step <= 50) {
    return OUTER_TRACK[(START_INDEX[color] + step) % 52]
  }
  if (step >= 51 && step <= 55) {
    return HOME_STRETCH[color][step - 51]
  }
  return null
}

function chooseSmartBotToken(
  color: PlayerColor,
  movable: number[],
  rollVal: number,
  state: TokenMap,
  activeColors: PlayerColor[]
): number {
  let bestIdx = movable[0]
  let bestWeight = -Infinity

  for (const mIdx of movable) {
    const cur = state[color][mIdx]
    const nextStep = cur === -1 ? 0 : cur + rollVal
    let weight = nextStep

    if (nextStep === 56) {
      weight += 600
    } else if (cur === -1) {
      weight += 220
    } else if (nextStep <= 50) {
      const targetTrack = (START_INDEX[color] + nextStep) % 52
      if (!SAFE_TRACK_INDICES.has(targetTrack)) {
        for (const opp of activeColors) {
          if (opp === color) continue
          const hitsOpp = state[opp].some(
            (os) => os >= 0 && os <= 50 && (START_INDEX[opp] + os) % 52 === targetTrack
          )
          if (hitsOpp) weight += 420
        }
      } else {
        weight += 90
      }

      // Bonus for leaving an unsafe square when chased behind
      const curTrack = (START_INDEX[color] + cur) % 52
      if (!SAFE_TRACK_INDICES.has(curTrack)) {
        weight += 30
      }
    } else {
      // Home stretch safety
      weight += 140
    }

    if (weight > bestWeight) {
      bestWeight = weight
      bestIdx = mIdx
    }
  }
  return bestIdx
}

function DiceFace({ value, rolling }: { value: number | null; rolling: boolean }) {
  const dotsMap: Record<number, number[]> = {
    1: [4],
    2: [0, 8],
    3: [0, 4, 8],
    4: [0, 2, 6, 8],
    5: [0, 2, 4, 6, 8],
    6: [0, 2, 3, 5, 6, 8],
  }
  const activeDots = dotsMap[value ?? 6] || dotsMap[1]

  return (
    <div
      className={`w-11 h-11 rounded-xl bg-white border-2 border-slate-300 shadow-inner grid grid-cols-3 grid-rows-3 p-1.5 gap-0.5 transition-transform ${
        rolling ? "animate-spin scale-105" : ""
      }`}
    >
      {Array.from({ length: 9 }).map((_, idx) => (
        <span
          key={idx}
          className={`rounded-full w-full h-full transition-opacity ${
            activeDots.includes(idx)
              ? value === 6
                ? "bg-rose-600"
                : "bg-slate-900"
              : "opacity-0"
          }`}
        />
      ))}
    </div>
  )
}

export function LudoArenaGame({ onScore }: InteractiveGameProps) {
  const [mode, setMode] = useState<LudoMode>("1v1-ai")
  const [tokens, setTokens] = useState<TokenMap>(() => cloneTokens(INITIAL_TOKENS))
  const [turnIdx, setTurnIdx] = useState(0)
  const [dice, setDice] = useState<number | null>(null)
  const [phase, setPhase] = useState<"idle" | "rolling" | "choosing" | "moving" | "gameover">("idle")
  const [winner, setWinner] = useState<PlayerColor | null>(null)
  const [statusLog, setStatusLog] = useState("Tap Roll Dice to begin! Get a 6 to unlock a token.")

  const tokensRef = useRef(tokens)
  tokensRef.current = tokens
  const turnIdxRef = useRef(turnIdx)
  turnIdxRef.current = turnIdx
  const sixStreakRef = useRef(0)
  const runIdRef = useRef(0)

  const activeColors = useMemo<PlayerColor[]>(() => {
    if (mode === "1v1-ai" || mode === "pass-2p") return ["red", "yellow"]
    return ["red", "green", "yellow", "blue"]
  }, [mode])

  const isBotPlayer = useCallback(
    (color: PlayerColor) => {
      if (mode === "pass-2p" || mode === "pass-4p") return false
      return color !== "red"
    },
    [mode]
  )

  const currentColor = activeColors[turnIdx % activeColors.length]

  const sleep = (ms: number) => new Promise<void>((res) => setTimeout(res, ms))

  const resetGame = (nextMode: LudoMode = mode) => {
    runIdRef.current += 1
    sixStreakRef.current = 0
    setMode(nextMode)
    const fresh = cloneTokens(INITIAL_TOKENS)
    tokensRef.current = fresh
    setTokens(fresh)
    setTurnIdx(0)
    turnIdxRef.current = 0
    setDice(null)
    setPhase("idle")
    setWinner(null)
    setStatusLog("New Ludo match ready! Red rolls first.")
  }

  useEffect(() => {
    return () => {
      runIdRef.current += 1
    }
  }, [])

  const advanceTurn = useCallback(
    (myRunId: number, message: string) => {
      if (runIdRef.current !== myRunId) return
      sixStreakRef.current = 0
      const nextIdx = (turnIdxRef.current + 1) % activeColors.length
      turnIdxRef.current = nextIdx
      setTurnIdx(nextIdx)
      setDice(null)
      setPhase("idle")
      setStatusLog(message)
    },
    [activeColors]
  )

  const animateAndCommitMove = useCallback(
    async (color: PlayerColor, tokenIdx: number, rollVal: number, myRunId: number) => {
      if (runIdRef.current !== myRunId) return
      setPhase("moving")

      const working = cloneTokens(tokensRef.current)
      const oldStep = working[color][tokenIdx]
      const targetStep = oldStep === -1 ? 0 : oldStep + rollVal

      if (oldStep === -1) {
        working[color][tokenIdx] = 0
        tokensRef.current = cloneTokens(working)
        setTokens(cloneTokens(working))
        playGameSfx("hop")
        await sleep(180)
        if (runIdRef.current !== myRunId) return
      } else {
        for (let step = oldStep + 1; step <= targetStep; step += 1) {
          if (runIdRef.current !== myRunId) return
          working[color][tokenIdx] = step
          tokensRef.current = cloneTokens(working)
          setTokens(cloneTokens(working))
          playGameSfx("hop")
          await sleep(130)
        }
      }

      if (runIdRef.current !== myRunId) return

      // Check opponent capture on non-safe track tiles
      let capturedOpponent = false
      if (targetStep >= 0 && targetStep <= 50) {
        const landedTrackIdx = (START_INDEX[color] + targetStep) % 52
        if (!SAFE_TRACK_INDICES.has(landedTrackIdx)) {
          for (const opp of activeColors) {
            if (opp === color) continue
            working[opp] = working[opp].map((oppStep) => {
              if (oppStep >= 0 && oppStep <= 50) {
                const oppTrackIdx = (START_INDEX[opp] + oppStep) % 52
                if (oppTrackIdx === landedTrackIdx) {
                  capturedOpponent = true
                  return -1
                }
              }
              return oppStep
            })
          }
        }
      }

      if (capturedOpponent) {
        playGameSfx("capture")
        tokensRef.current = cloneTokens(working)
        setTokens(cloneTokens(working))
      }

      // Check win condition
      if (working[color].every((s) => s === 56)) {
        playGameSfx("win")
        setWinner(color)
        setPhase("gameover")
        setStatusLog(`${COLOR_META[color].label} finishes all 4 tokens & WINS!`)
        if (color === "red") onScore?.(activeColors.length === 4 ? 900 : 600)
        else onScore?.(150)
        return
      }

      const getsBonus = rollVal === 6 || capturedOpponent || targetStep === 56
      if (getsBonus) {
        setDice(null)
        setPhase("idle")
        setStatusLog(
          capturedOpponent
            ? `${COLOR_META[color].label} captured a token! Bonus roll!`
            : targetStep === 56
              ? `${COLOR_META[color].label} reached Home! Bonus roll!`
              : `${COLOR_META[color].label} rolled a 6! Bonus roll!`
        )
      } else {
        const nextColor = activeColors[(turnIdxRef.current + 1) % activeColors.length]
        advanceTurn(myRunId, `${COLOR_META[nextColor].label}'s turn to roll.`)
      }
    },
    [activeColors, advanceTurn, onScore]
  )

  const handleRollDice = useCallback(async () => {
    if (phase !== "idle" || winner) return
    const myRunId = runIdRef.current
    const color = activeColors[turnIdxRef.current % activeColors.length]

    setPhase("rolling")
    playGameSfx("roll")

    // Brief dice tumble effect
    for (let i = 0; i < 4; i += 1) {
      if (runIdRef.current !== myRunId) return
      setDice(Math.floor(Math.random() * 6) + 1)
      await sleep(75)
    }

    if (runIdRef.current !== myRunId) return
    const rollVal = Math.floor(Math.random() * 6) + 1
    setDice(rollVal)

    if (rollVal === 6) sixStreakRef.current += 1
    else sixStreakRef.current = 0

    // Classic rule: three consecutive 6s forfeits turn
    if (sixStreakRef.current >= 3) {
      setStatusLog(`${COLOR_META[color].label} rolled three 6s in a row — turn skipped!`)
      await sleep(850)
      const nextColor = activeColors[(turnIdxRef.current + 1) % activeColors.length]
      advanceTurn(myRunId, `${COLOR_META[nextColor].label}'s turn to roll.`)
      return
    }

    const movable = getMovableTokenIndices(tokensRef.current[color], rollVal)
    if (movable.length === 0) {
      setStatusLog(`${COLOR_META[color].label} rolled ${rollVal} (no legal moves).`)
      await sleep(700)
      const nextColor = activeColors[(turnIdxRef.current + 1) % activeColors.length]
      advanceTurn(myRunId, `${COLOR_META[nextColor].label}'s turn to roll.`)
      return
    }

    if (isBotPlayer(color)) {
      const botPick = chooseSmartBotToken(
        color,
        movable,
        rollVal,
        tokensRef.current,
        activeColors
      )
      setStatusLog(`${COLOR_META[color].label} rolled ${rollVal}...`)
      await sleep(350)
      await animateAndCommitMove(color, botPick, rollVal, myRunId)
      return
    }

    // Human player: auto-move if only 1 legal move OR if all movable tokens are still inside yard
    const allInYard = movable.every((idx) => tokensRef.current[color][idx] === -1)
    if (movable.length === 1 || allInYard) {
      setStatusLog(`${COLOR_META[color].label} rolled ${rollVal}! Moving token...`)
      await sleep(260)
      await animateAndCommitMove(color, movable[0], rollVal, myRunId)
      return
    }

    setPhase("choosing")
    setStatusLog(`${COLOR_META[color].label} rolled ${rollVal}! Tap a glowing token to move.`)
  }, [phase, winner, activeColors, isBotPlayer, advanceTurn, animateAndCommitMove])

  // Auto-trigger Bot turn cleanly whenever phase returns to "idle" on a Bot's turn
  useEffect(() => {
    if (phase !== "idle" || winner) return
    if (!isBotPlayer(currentColor)) return

    const timer = setTimeout(() => {
      void handleRollDice()
    }, 520)

    return () => clearTimeout(timer)
  }, [phase, winner, currentColor, isBotPlayer, handleRollDice])

  const selectableTokens = useMemo(() => {
    if (phase !== "choosing" || dice === null || isBotPlayer(currentColor)) return []
    return getMovableTokenIndices(tokens[currentColor], dice)
  }, [phase, dice, currentColor, tokens, isBotPlayer])

  // Group track/stretch tokens (steps 0..55) by board coordinate
  const trackTokensByCoord = useMemo(() => {
    const map = new Map<string, { color: PlayerColor; tokenIdx: number; step: number }[]>()
    for (const color of activeColors) {
      tokens[color].forEach((step, tokenIdx) => {
        const coord = getTrackCoord(color, step)
        if (!coord) return
        const key = `${coord[0]}-${coord[1]}`
        const list = map.get(key) || []
        list.push({ color, tokenIdx, step })
        map.set(key, list)
      })
    }
    return map
  }, [tokens, activeColors])

  const getTrackCellStyle = (r: number, c: number): string => {
    if (r === 6 && c === 1) return "bg-rose-500 text-white"
    if (r === 7 && c >= 1 && c <= 5) return "bg-rose-200 dark:bg-rose-900/75"
    if (r === 1 && c === 8) return "bg-emerald-500 text-white"
    if (c === 7 && r >= 1 && r <= 5) return "bg-emerald-200 dark:bg-emerald-900/75"
    if (r === 8 && c === 13) return "bg-amber-400 text-slate-950"
    if (r === 7 && c >= 9 && c <= 13) return "bg-amber-200 dark:bg-amber-900/75"
    if (r === 13 && c === 6) return "bg-blue-500 text-white"
    if (c === 7 && r >= 9 && r <= 13) return "bg-blue-200 dark:bg-blue-900/75"
    return "bg-white dark:bg-slate-800"
  }

  const renderYardCorner = (
    color: PlayerColor,
    gridAreaStyle: React.CSSProperties
  ) => {
    const isActiveTurn = currentColor === color
    const isEnabled = activeColors.includes(color)
    const meta = COLOR_META[color]
    const yardIndices = [0, 1, 2, 3]

    return (
      <div
        key={`yard-${color}`}
        style={gridAreaStyle}
        className={`${meta.yardBg} p-2.5 sm:p-3.5 border border-slate-800/30 flex items-center justify-center relative ${
          isActiveTurn ? "ring-4 ring-inset ring-white/90" : ""
        } ${!isEnabled ? "opacity-45" : ""}`}
      >
        <div className="w-full h-full bg-white dark:bg-slate-900 rounded-2xl shadow-inner p-2 sm:p-2.5 grid grid-cols-2 grid-rows-2 gap-2 place-items-center">
          {yardIndices.map((idx) => {
            const step = tokens[color][idx]
            const isInYard = isEnabled && step === -1
            const isSelectable =
              isInYard && currentColor === color && selectableTokens.includes(idx)
            return (
              <div
                key={idx}
                className={`w-full h-full rounded-full border-2 ${meta.yardRing} bg-slate-100 dark:bg-slate-800 flex items-center justify-center`}
              >
                {isInYard && (
                  <button
                    type="button"
                    disabled={!isSelectable}
                    onClick={() => {
                      if (isSelectable && dice !== null) {
                        void animateAndCommitMove(color, idx, dice, runIdRef.current)
                      }
                    }}
                    className={`w-5 h-5 sm:w-7 sm:h-7 rounded-full bg-gradient-to-br ${meta.tokenGrad} border-2 border-white shadow-md relative transition-transform ${
                      isSelectable
                        ? "ring-4 ring-cyan-300 scale-115 animate-bounce cursor-pointer"
                        : "cursor-default"
                    }`}
                    aria-label={`${meta.label} yard token ${idx + 1}`}
                  >
                    <span className="absolute top-1 left-1 w-1.5 h-1.5 rounded-full bg-white/75" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Mode Selector + Sound + Reset */}
      <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
        {(
          [
            { id: "1v1-ai", label: "1v1 Vs AI" },
            { id: "4p-ai", label: "4P Vs Bots" },
            { id: "pass-2p", label: "2P Pass & Play" },
            { id: "pass-4p", label: "4P Pass & Play" },
          ] as { id: LudoMode; label: string }[]
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => resetGame(m.id)}
            className={`px-3 py-1.5 rounded-xl border transition-colors ${
              mode === m.id
                ? "bg-blue-600 text-white border-blue-500 shadow"
                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700"
            }`}
          >
            {m.label}
          </button>
        ))}

        <button
          type="button"
          onClick={() => resetGame(mode)}
          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
        >
          <RotateCcw size={13} /> Reset
        </button>
      </div>

      {/* Player Status Cards */}
      <div className="w-full max-w-[460px] grid grid-cols-2 sm:grid-cols-4 gap-2">
        {activeColors.map((color) => {
          const homeCount = tokens[color].filter((s) => s === 56).length
          const isTurn = currentColor === color && !winner
          return (
            <div
              key={color}
              className={`px-3 py-2 rounded-xl border flex items-center justify-between gap-2 text-xs transition-all ${
                isTurn
                  ? `${COLOR_META[color].badgeBg} ring-2 ring-current font-extrabold`
                  : "bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 font-semibold"
              }`}
            >
              <span className="inline-flex items-center gap-1 truncate">
                {isBotPlayer(color) ? <Bot size={12} /> : <User size={12} />}
                {COLOR_META[color].label}
              </span>
              <span className="font-mono text-[11px]">{homeCount}/4</span>
            </div>
          )
        })}
      </div>

      {/* Interactive Dice & Match Commentary Bar */}
      <div className="w-full max-w-[460px] flex items-center justify-between gap-3 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="min-w-0 flex-1">
          <p className={`text-xs font-extrabold ${COLOR_META[currentColor].text}`}>
            {COLOR_META[currentColor].label}&apos;s Turn {isBotPlayer(currentColor) ? "(Bot)" : "(Tap Roll)"}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-300 leading-snug mt-0.5">
            {statusLog}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void handleRollDice()}
          disabled={isBotPlayer(currentColor) || phase !== "idle" || Boolean(winner)}
          className="flex items-center gap-2.5 p-1.5 pr-3 rounded-2xl bg-gradient-to-r from-rose-500 to-orange-500 hover:opacity-95 disabled:opacity-45 text-white font-extrabold text-xs shadow-lg cursor-pointer flex-shrink-0 transition-all active:scale-95"
        >
          <DiceFace value={dice} rolling={phase === "rolling"} />
          <span>{phase === "rolling" ? "..." : phase === "choosing" ? "Pick Goti" : "Roll"}</span>
        </button>
      </div>

      {/* Authentic 15x15 Ludo Board */}
      <div
        className="w-full max-w-[460px] aspect-square rounded-2xl overflow-hidden border-[3px] border-slate-700 dark:border-slate-500 grid shadow-2xl select-none bg-slate-200 dark:bg-slate-800"
        style={{
          gridTemplateColumns: "repeat(15, minmax(0, 1fr))",
          gridTemplateRows: "repeat(15, minmax(0, 1fr))",
        }}
      >
        {/* 4 Corner Yards (6x6 each) */}
        {renderYardCorner("red", { gridColumn: "1 / 7", gridRow: "1 / 7" })}
        {renderYardCorner("green", { gridColumn: "10 / 16", gridRow: "1 / 7" })}
        {renderYardCorner("yellow", { gridColumn: "10 / 16", gridRow: "10 / 16" })}
        {renderYardCorner("blue", { gridColumn: "1 / 7", gridRow: "10 / 16" })}

        {/* Center Home Pinwheel (3x3 at center) */}
        <div
          style={{ gridColumn: "7 / 10", gridRow: "7 / 10" }}
          className="relative border border-slate-400/60 overflow-hidden flex items-center justify-center bg-white dark:bg-slate-900"
        >
          <svg viewBox="0 0 100 100" className="w-full h-full block">
            <polygon points="0,0 50,50 0,100" fill="#e11d48" />
            <polygon points="0,0 100,0 50,50" fill="#059669" />
            <polygon points="100,0 100,100 50,50" fill="#fbbf24" />
            <polygon points="0,100 100,100 50,50" fill="#2563eb" />
            <circle cx="50" cy="50" r="17" fill="#0f172a" stroke="#ffffff" strokeWidth="2" />
          </svg>
          <Trophy size={14} className="absolute text-amber-300 pointer-events-none" />
          {/* Finished home counters inside each color's triangle */}
          {tokens.red.filter((s) => s === 56).length > 0 && (
            <span className="absolute left-1 text-[9px] font-black text-white drop-shadow pointer-events-none">
              {tokens.red.filter((s) => s === 56).length}
            </span>
          )}
          {tokens.green.filter((s) => s === 56).length > 0 && (
            <span className="absolute top-0.5 text-[9px] font-black text-white drop-shadow pointer-events-none">
              {tokens.green.filter((s) => s === 56).length}
            </span>
          )}
          {tokens.yellow.filter((s) => s === 56).length > 0 && (
            <span className="absolute right-1 text-[9px] font-black text-slate-950 drop-shadow pointer-events-none">
              {tokens.yellow.filter((s) => s === 56).length}
            </span>
          )}
          {tokens.blue.filter((s) => s === 56).length > 0 && (
            <span className="absolute bottom-0.5 text-[9px] font-black text-white drop-shadow pointer-events-none">
              {tokens.blue.filter((s) => s === 56).length}
            </span>
          )}
        </div>

        {/* Remaining 72 Track + Home-Stretch Cells */}
        {Array.from({ length: 15 * 15 }).map((_, idx) => {
          const r = Math.floor(idx / 15)
          const c = idx % 15

          // Skip corners & center already spanned above
          const inCorner =
            (r < 6 && c < 6) ||
            (r < 6 && c >= 9) ||
            (r >= 9 && c >= 9) ||
            (r >= 9 && c < 6)
          const inCenter = r >= 6 && r <= 8 && c >= 6 && c <= 8
          if (inCorner || inCenter) return null

          const cellKey = `${r}-${c}`
          const trackIdx = TRACK_LOOKUP.get(cellKey)
          const isSafe = trackIdx !== undefined && SAFE_TRACK_INDICES.has(trackIdx)
          const cellTokens = trackTokensByCoord.get(cellKey) || []

          return (
            <div
              key={cellKey}
              style={{ gridColumnStart: c + 1, gridRowStart: r + 1 }}
              className={`relative border-[0.5px] border-slate-300 dark:border-slate-700 flex items-center justify-center ${getTrackCellStyle(r, c)}`}
            >
              {isSafe && cellTokens.length === 0 && (
                <span className="text-[11px] font-bold opacity-80 leading-none">★</span>
              )}

              {cellTokens.length > 0 && (
                <div className="relative w-full h-full flex flex-wrap items-center justify-center gap-0.5 p-0.5 z-10">
                  {cellTokens.map((t) => {
                    const isSelectable =
                      t.color === currentColor && selectableTokens.includes(t.tokenIdx)
                    const multi = cellTokens.length > 1
                    return (
                      <button
                        key={`${t.color}-${t.tokenIdx}`}
                        type="button"
                        disabled={!isSelectable}
                        onClick={() => {
                          if (isSelectable && dice !== null) {
                            void animateAndCommitMove(t.color, t.tokenIdx, dice, runIdRef.current)
                          }
                        }}
                        className={`${
                          multi ? "w-3 h-3 sm:w-3.5 sm:h-3.5" : "w-4 h-4 sm:w-5 sm:h-5"
                        } rounded-full bg-gradient-to-br ${
                          COLOR_META[t.color].tokenGrad
                        } border-[1.5px] border-white shadow-md relative transition-transform ${
                          isSelectable
                            ? "ring-4 ring-cyan-300 scale-125 animate-bounce cursor-pointer z-20"
                            : "cursor-default"
                        }`}
                        title={`${COLOR_META[t.color].label} token #${t.tokenIdx + 1}`}
                      >
                        {!multi && (
                          <span className="absolute top-0.5 left-0.5 w-1 h-1 rounded-full bg-white/80" />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {winner && (
        <div className="px-4 py-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 text-sm font-extrabold flex items-center gap-2">
          <Sparkles size={16} />
          <span>{COLOR_META[winner].label} Wins the Match!</span>
        </div>
      )}
    </div>
  )
}
