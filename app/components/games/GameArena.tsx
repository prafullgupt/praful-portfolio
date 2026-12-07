"use client"

import React, { useState, useEffect, useCallback } from "react"
import { Trophy } from "lucide-react"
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

const GAME_COMPONENTS: Record<string, React.ComponentType<InteractiveGameProps>> = {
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

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(`pg_game_best_${slug}`) || "0")
      if (!Number.isNaN(saved) && saved > 0) setBestScore(saved)
    } catch {
      // Ignore storage access restrictions cleanly
    }
  }, [slug])

  const handleScore = useCallback(
    (score: number) => {
      setBestScore((prev) => {
        const nextBest = Math.max(prev, score)
        try {
          localStorage.setItem(`pg_game_best_${slug}`, String(nextBest))
        } catch {
          // Ignore storage access restrictions cleanly
        }
        return nextBest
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

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Interactive Browser Arcade
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800 text-xs font-bold">
          <Trophy size={13} />
          Best Score: {bestScore}
        </span>
      </div>

      <ActiveGame onScore={handleScore} />
    </div>
  )
}
