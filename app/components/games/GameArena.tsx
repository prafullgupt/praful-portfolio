"use client"

import React, { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import { ArrowRight, Flame, Gamepad2, Play, Sparkles, Trophy, Volume2, VolumeX, Wrench } from "lucide-react"
import { getGameBySlug } from "@/lib/games-data"
import GoogleAd, { type AdSlotStatus } from "@/app/components/GoogleAd"
import ShareButtons from "@/app/components/ShareButtons"
import GameLogo from "./GameLogo"
import { isGameSoundEnabled, setGameSoundEnabled } from "./gameSfx"
import {
  TicTacToeGame,
  MemoryMatchGame,
  MinesweeperGame,
  Puzzle2048Game,
  Sliding15PuzzleGame,
  type InteractiveGameProps,
} from "./BoardGames"
import {
  SnakeArcadeGame,
  BrickBreakerGame,
  WhackABugGame,
  SimonSequenceGame,
  ReactionTimeGame,
} from "./ArcadeGames"
import {
  RockPaperScissorsGame,
  WordScrambleGame,
  SpeedMathSprintGame,
  NumberGuessGame,
  TypingSpeedGame,
} from "./BrainWordGames"
import { CarRacing3DGame, BikeRacing3DGame } from "./Racing3DGames"
import { LudoArenaGame } from "./LudoGame"
import { ChessMasterGame } from "./ChessGame"
import { BlockBlastPuzzleGame, Sudoku9x9Game } from "./PuzzleSudokuGames"

const GAME_COMPONENTS: Record<string, React.ComponentType<InteractiveGameProps>> = {
  "turbo-3d-car-racer": CarRacing3DGame,
  "moto-3d-bike-rush": BikeRacing3DGame,
  "ludo-arena-ai": LudoArenaGame,
  "chess-master-ai": ChessMasterGame,
  "block-blast-puzzle": BlockBlastPuzzleGame,
  "sudoku-classic-9x9": Sudoku9x9Game,
  "tic-tac-toe-ai": TicTacToeGame,
  "memory-card-match": MemoryMatchGame,
  "snake-arcade": SnakeArcadeGame,
  "2048-sliding-puzzle": Puzzle2048Game,
  "whack-a-bug": WhackABugGame,
  "minesweeper-classic": MinesweeperGame,
  "simon-says-sequence": SimonSequenceGame,
  "rock-paper-scissors-pro": RockPaperScissorsGame,
  "word-scramble-dev": WordScrambleGame,
  "reaction-time-tester": ReactionTimeGame,
  "speed-math-sprint": SpeedMathSprintGame,
  "sliding-15-puzzle": Sliding15PuzzleGame,
  "number-guess-hi-lo": NumberGuessGame,
  "typing-speed-wpm": TypingSpeedGame,
  "brick-breaker-paddle": BrickBreakerGame,
}

export default function GameArena({ slug }: { slug: string }) {
  const [bestScore, setBestScore] = useState<number>(0)
  const [lastScore, setLastScore] = useState<number>(0)
  const [totalXp, setTotalXp] = useState<number>(0)
  const [adCountdown, setAdCountdown] = useState<number>(5)
  const [adDone, setAdDone] = useState<boolean>(false)
  const [preRollAdStatus, setPreRollAdStatus] = useState<AdSlotStatus>("pending")
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true)

  const gameMeta = getGameBySlug(slug)
  const gameTitle = gameMeta?.shortName || "Browser Arcade"

  useEffect(() => {
    setSoundEnabled(isGameSoundEnabled())
  }, [])

  useEffect(() => {
    setLastScore(0)
    setAdCountdown(5)
    setAdDone(false)
    setPreRollAdStatus("pending")
    try {
      const saved = Number(localStorage.getItem(`pg_game_best_${slug}`) || "0")
      if (!Number.isNaN(saved) && saved > 0) setBestScore(saved)
      else setBestScore(0)

      const savedXp = Number(localStorage.getItem("pg_arcade_total_xp") || "0")
      if (!Number.isNaN(savedXp) && savedXp > 0) setTotalXp(savedXp)
    } catch {
      // Ignore storage access restrictions cleanly
    }
  }, [slug])

  useEffect(() => {
    if (adDone) return
    if (adCountdown <= 0) {
      setAdDone(true)
      return
    }
    const timer = setTimeout(() => {
      setAdCountdown((prev) => prev - 1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [adCountdown, adDone])

  const handleScore = useCallback(
    (score: number) => {
      setLastScore(score)
      setBestScore((prev) => {
        const nextBest = Math.max(prev, score)
        try {
          localStorage.setItem(`pg_game_best_${slug}`, String(nextBest))
        } catch {
          // Ignore storage access restrictions cleanly
        }
        return nextBest
      })
      setTotalXp((prevXp) => {
        const nextXp = prevXp + Math.max(5, Math.min(50, Math.round(score / 10)))
        try {
          localStorage.setItem("pg_arcade_total_xp", String(nextXp))
        } catch {
          // Ignore storage access restrictions cleanly
        }
        return nextXp
      })
    },
    [slug]
  )

  const ActiveGame = GAME_COMPONENTS[slug]

  if (!ActiveGame) {
    return (
      <p className="text-sm text-slate-600 dark:text-slate-400">
        Select a valid game from the Arcade Hub to start playing.
      </p>
    )
  }

  const displayScore = lastScore || bestScore
  const challengeText =
    displayScore > 0
      ? `I scored ${displayScore} in ${gameTitle} on Praful Gupta's Browser Arcade! Can you beat my score?`
      : `Play ${gameTitle} free in your browser (zero install) on Praful Gupta's Arcade:`

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div className="flex items-center gap-2 min-w-0">
          {gameMeta && (
            <GameLogo game={gameMeta} size="xs" className="w-6 h-6 rounded-md shadow-none" />
          )}
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
            {gameTitle} • Arcade
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {lastScore > 0 && (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800 text-xs font-bold">
              <Sparkles size={12} />
              Latest: {lastScore}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold">
            <Trophy size={13} />
            Best: {bestScore}
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 text-xs font-bold">
            <Flame size={12} />
            Arcade XP: {totalXp}
          </span>
          <button
            type="button"
            onClick={() => {
              const next = !soundEnabled
              setSoundEnabled(next)
              setGameSoundEnabled(next)
            }}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs font-bold transition-colors ${
              soundEnabled
                ? "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700"
            }`}
            aria-label={soundEnabled ? "Mute game sound effects" : "Unmute game sound effects"}
            title={soundEnabled ? "Sound ON" : "Sound OFF"}
          >
            {soundEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
            <span>{soundEnabled ? "SFX" : "Muted"}</span>
          </button>
        </div>
      </div>

      {!adDone ? (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/80 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              {gameMeta ? (
                <GameLogo game={gameMeta} size="sm" />
              ) : (
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center shadow">
                  <Gamepad2 size={18} />
                </div>
              )}
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                  Loading {gameTitle}
                </p>
                <p className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100">
                  Game starts automatically in {adCountdown}s
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAdDone(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-95 text-white text-xs font-extrabold shadow-md cursor-pointer"
            >
              <Play size={13} />
              <span>Skip &amp; Play Now</span>
            </button>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 via-blue-600 to-purple-600 transition-all duration-1000 ease-linear"
              style={{ width: `${((5 - adCountdown) / 5) * 100}%` }}
            />
          </div>

          <div className="space-y-3 pt-1">
            <GoogleAd
              slot="2435282524"
              format="auto"
              onStatusChange={setPreRollAdStatus}
            />

            {preRollAdStatus !== "filled" && (
              <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900/70 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <Wrench size={11} /> Sponsor Spotlight • Free Tools
                  </span>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                    Try Free India Salary/Tax, SIP, GST Invoice &amp; Developer Generators
                  </p>
                </div>
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  <span>Explore 18 Tools</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            )}
          </div>
        </div>
      ) : (
        <ActiveGame onScore={handleScore} />
      )}

      <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <ShareButtons
          title={`${gameTitle} Challenge`}
          path={`/games/${slug}`}
          shareText={challengeText}
          label="Challenge Friends"
        />
        <Link
          href="/tools"
          className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
        >
          Try Free Developer Tools →
        </Link>
      </div>
    </div>
  )
}
