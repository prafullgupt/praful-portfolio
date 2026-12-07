import Link from "next/link"
import { ArrowRight, Gamepad2, Sparkles, Trophy } from "lucide-react"
import { MINI_GAMES } from "@/lib/games-data"
import GameLogo from "@/app/components/games/GameLogo"

export default function FeaturedGames() {
  const previewGames = MINI_GAMES.slice(0, 6)

  return (
    <section
      id="games"
      className="py-14 sm:py-24 bg-slate-50 dark:bg-gray-900/95 border-t border-slate-200/70 dark:border-slate-800/80 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/60 text-purple-600 dark:text-purple-400 text-xs font-bold mb-3">
              <Gamepad2 size={14} />
              <span>Interactive Browser Arcade</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Play{" "}
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-cyan-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                {MINI_GAMES.length} Mini-Games
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Take a quick break—explore {MINI_GAMES.length} playable arcade, brain memory, puzzle, and coding reflex games right in your browser on mobile or desktop.
            </p>
          </div>

          <Link
            href="/games"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-lg shadow-blue-500/25 transition-all w-max flex-shrink-0"
          >
            <Gamepad2 size={16} />
            <span>Open All {MINI_GAMES.length} Games</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Interactive Clickable Arcade Banner -> Launches 15-Game List */}
        <Link
          href="/games"
          className="group block mb-8 rounded-3xl p-5 sm:p-7 bg-slate-900 bg-gradient-to-r from-indigo-950 via-slate-900 to-purple-950 border border-indigo-500/35 text-white shadow-xl hover:border-cyan-400/60 transition-all"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform">
                <Trophy size={24} className="text-white" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-cyan-300 mb-1">
                  <Sparkles size={12} />
                  <span>Zero Install • High-Score Tracking</span>
                </div>
                <h3 className="text-base sm:text-xl font-extrabold text-white">
                  Browse Full {MINI_GAMES.length}-Game Arcade Collection
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  3D Car &amp; Bike Racing, Ludo Arena, Chess AI, Sudoku 9x9, Block Puzzle + 15 more!
                </p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 group-hover:bg-blue-600 border border-white/20 text-xs sm:text-sm font-bold text-white transition-colors w-max flex-shrink-0">
              <span>View {MINI_GAMES.length} Games</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
        </Link>

        {/* Mobile swipe hint */}
        <div className="flex items-center justify-between mb-3 md:hidden">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Quick Launch Arcade
          </span>
          <span className="text-xs font-semibold text-purple-600 dark:text-purple-400">
            Swipe games →
          </span>
        </div>

        {/* Horizontal Swipe Rail on Phone, 3-Col Grid on Tablet/Desktop */}
        <div className="flex overflow-x-auto overscroll-x-contain snap-x snap-proximity gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 scrollbar-none">
          {previewGames.map((game) => (
            <Link
              key={game.slug}
              href={`/games/${game.slug}`}
              className="group w-[82vw] max-w-[330px] md:w-auto md:max-w-none snap-start flex-shrink-0 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className={`p-4 sm:p-5 bg-slate-900 bg-gradient-to-br ${game.accentGradient} text-white`}>
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-black/25 border border-white/20">
                      {game.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-black/25 border border-white/25">
                      {game.badge}
                    </span>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <GameLogo
                      game={game}
                      size="md"
                      className="group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base sm:text-lg font-extrabold leading-snug line-clamp-2">
                        {game.name}
                      </h3>
                      <p className="text-[11px] text-white/80 font-medium mt-0.5 truncate">
                        {game.difficulty} • {game.controls}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                    {game.tagline}
                  </p>
                </div>
              </div>

              <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
                <span>Play {game.shortName}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
