import type { Metadata } from "next"
import { Gamepad2, ShieldCheck } from "lucide-react"
import { MINI_GAMES, getGameCategories } from "@/lib/games-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import GamesListClient from "@/app/components/games/GamesListClient"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: `${MINI_GAMES.length} Free Browser Games — 3D Racing, Ludo, Chess, Sudoku & Puzzles`,
  description:
    `Play ${MINI_GAMES.length} free interactive browser games built by Praful Gupta: Turbo 3D Car Racer, Moto 3D Bike Rush, Classic Ludo, Chess AI, Sudoku 9x9, Block Blast Puzzle, 2048, Neon Snake, Typing WPM, and more.`,
  path: "/games",
  keywords: [
    "play Ludo online free",
    "play Chess against AI online",
    "free 9x9 Sudoku online",
    "10x10 block puzzle game",
    "free online 3D car racing game",
    "free 3D bike racing browser game",
  ],
})

export default function GamesIndexPage() {
  const categories = getGameCategories()

  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Interactive Browser Mini-Games Arcade (${MINI_GAMES.length} Games)`,
    url: `${siteUrl}/games`,
    description:
      `${MINI_GAMES.length} free zero-install 3D racing, arcade, brain, puzzle, and strategy browser games running directly on mobile and desktop.`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: MINI_GAMES.map((game, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteUrl}/games/${game.slug}`,
        name: game.name,
      })),
    },
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/70 border border-purple-200 dark:border-purple-800/60 text-purple-600 dark:text-purple-400 text-xs font-bold mb-4">
            <Gamepad2 size={14} />
            <span>Interactive Arcade • {MINI_GAMES.length} Playable Games</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Play {MINI_GAMES.length} Free{" "}
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              Browser Mini-Games
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
            Instant arcade classics, brain-training memory challenges, and logic puzzles designed for both desktop keyboards and mobile touch screens—pick any game below to start playing immediately.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-200">
            <ShieldCheck size={15} className="text-emerald-500" />
            <span>Instant Browser Play • No Downloads • Local High-Score Saving</span>
          </div>
        </div>

        {/* Top Inline AdSense Banner Above Arcade Grid */}
        <SponsoredAdSection variant="inline" className="mb-8" />

        <GamesListClient games={MINI_GAMES} categories={categories} />

        <SponsoredAdSection variant="inline" className="mt-12" />
      </div>

      <SponsoredAdSection />
    </main>
  )
}
