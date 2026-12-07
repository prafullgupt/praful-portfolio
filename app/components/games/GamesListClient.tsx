"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowRight, Flame, Gamepad2, Search, Sparkles, Trophy, X } from "lucide-react"
import type { GameItem } from "@/lib/games-data"
import GameLogo from "./GameLogo"

interface GamesListClientProps {
  games: GameItem[]
  categories: string[]
}

export default function GamesListClient({ games, categories }: GamesListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [savedBests, setSavedBests] = useState<Record<string, number>>({})
  const [totalXp, setTotalXp] = useState<number>(0)

  useEffect(() => {
    try {
      const nextBests: Record<string, number> = {}
      for (const g of games) {
        const val = Number(localStorage.getItem(`pg_game_best_${g.slug}`) || "0")
        if (!Number.isNaN(val) && val > 0) nextBests[g.slug] = val
      }
      setSavedBests(nextBests)
      const xp = Number(localStorage.getItem("pg_arcade_total_xp") || "0")
      if (!Number.isNaN(xp) && xp > 0) setTotalXp(xp)
    } catch {
      // Ignore storage access errors
    }
  }, [games])

  const dailyChallengeGame = useMemo(() => {
    const dayIndex = Math.floor(Date.now() / 86400000) % games.length
    return games[dayIndex] || games[0]
  }, [games])

  const filteredGames = games.filter((game) => {
    const matchesCat = selectedCategory === "All" || game.category === selectedCategory
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      q === "" ||
      game.name.toLowerCase().includes(q) ||
      game.tagline.toLowerCase().includes(q) ||
      game.category.toLowerCase().includes(q)
    return matchesCat && matchesSearch
  })

  return (
    <div className="space-y-8">
      {/* Daily Challenge + Local Arcade Stats Banner */}
      {dailyChallengeGame && (
        <div className="rounded-3xl p-5 sm:p-6 bg-slate-900 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/35 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div className="flex items-start sm:items-center gap-4">
            <GameLogo game={dailyChallengeGame} size="lg" />
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
                  <Trophy size={12} /> Daily Challenge Pick
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-400/20 text-purple-200 border border-purple-400/30">
                  <Flame size={12} /> Your Arcade XP: {totalXp}
                </span>
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                Today&apos;s Spotlight: {dailyChallengeGame.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-300">
                {dailyChallengeGame.tagline}
              </p>
            </div>
          </div>
          <Link
            href={`/games/${dailyChallengeGame.slug}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-95 text-white text-xs sm:text-sm font-bold flex-shrink-0 w-max"
          >
            <Gamepad2 size={15} />
            <span>Play Daily Pick</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      )}

      {/* Category Filters & Search */}
      <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          {["All", ...categories].map((cat) => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400"
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <div className="relative w-full lg:w-72 flex-shrink-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search ${games.length} mini-games...`}
            aria-label="Search browser games"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear game search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Game Cards Grid */}
      {filteredGames.length === 0 ? (
        <div className="text-center py-14 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <Gamepad2 className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No games matched &ldquo;{searchQuery}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All")
              setSearchQuery("")
            }}
            className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game) => {
            const personalBest = savedBests[game.slug] || 0
            return (
              <article
                key={game.slug}
                className="group rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className={`p-5 bg-slate-900 bg-gradient-to-br ${game.accentGradient} text-white`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-bold mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                        {game.category}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/25 border border-white/25">
                        <Sparkles size={11} />
                        {personalBest > 0 ? `Best: ${personalBest}` : game.badge}
                      </span>
                    </div>
                    <div className="flex items-start gap-3.5">
                      <GameLogo
                        game={game}
                        size="md"
                        className="group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                      />
                      <div className="min-w-0 flex-1">
                        <h2 className="text-base sm:text-lg font-extrabold leading-snug line-clamp-2">
                          {game.name}
                        </h2>
                        <p className="text-[11px] text-white/80 font-medium mt-1 truncate">
                          {game.difficulty} • {game.shortName}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 sm:p-6">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {game.tagline}
                    </p>
                    <div className="flex flex-wrap gap-2 text-[11px] font-semibold">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                        Difficulty: {game.difficulty}
                      </span>
                      <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300">
                        Controls: {game.controls}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 sm:px-6 pb-5 pt-4 border-t border-slate-100 dark:border-slate-700/60">
                  <Link
                    href={`/games/${game.slug}`}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl bg-slate-900 dark:bg-blue-600 hover:bg-blue-600 dark:hover:bg-blue-500 text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <Gamepad2 size={15} />
                    <span>Play {game.shortName}</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
