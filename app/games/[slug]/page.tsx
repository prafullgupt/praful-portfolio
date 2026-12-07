import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  HelpCircle,
  Lightbulb,
} from "lucide-react"
import { MINI_GAMES, getGameBySlug } from "@/lib/games-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import GameArena from "@/app/components/games/GameArena"
import GameLogo from "@/app/components/games/GameLogo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export function generateStaticParams() {
  return MINI_GAMES.map((game) => ({
    slug: game.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const game = getGameBySlug(slug)

  if (!game) {
    return buildPageMetadata({
      title: "Game Not Found",
      description: "The requested browser mini-game could not be found.",
      path: "/games",
    })
  }

  return buildPageMetadata({
    title: `${game.name} — Play Free Online`,
    description: game.description,
    path: `/games/${game.slug}`,
    keywords: [game.name, game.shortName, game.category, "free browser game", "mini game online"],
  })
}

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const game = getGameBySlug(slug)

  if (!game) {
    notFound()
  }

  const relatedGames = MINI_GAMES.filter((g) => g.slug !== game.slug).slice(0, 3)

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "VideoGame",
        name: game.name,
        url: `${siteUrl}/games/${game.slug}`,
        image: `${siteUrl}${game.iconImage}`,
        genre: game.category,
        playMode: "SinglePlayer",
        gamePlatform: "Web Browser",
        applicationCategory: "Game",
        operatingSystem: "Any",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: game.description,
        author: {
          "@type": "Person",
          name: "Praful Gupta",
          url: `${siteUrl}/about`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Games", item: `${siteUrl}/games` },
          {
            "@type": "ListItem",
            position: 3,
            name: game.shortName,
            item: `${siteUrl}/games/${game.slug}`,
          },
        ],
      },
    ],
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/games" className="hover:text-blue-600 dark:hover:text-blue-400">
                Mini Games ({MINI_GAMES.length})
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 dark:text-slate-200 font-medium">{game.shortName}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-purple-50 dark:bg-purple-950/80 text-purple-600 dark:text-purple-400 border border-purple-200 dark:border-purple-800/60">
              {game.category}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              <Gamepad2 size={13} />
              Difficulty: {game.difficulty} • {game.controls}
            </span>
          </div>

          <div className="flex items-start gap-4 mb-3">
            <GameLogo
              game={game}
              size="lg"
              className="ring-slate-200 dark:ring-slate-700"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                {game.name}
              </h1>
            </div>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {game.description}
          </p>
        </header>

        {/* Top AdSense Banner Directly Above Game Stage */}
        <SponsoredAdSection variant="inline" className="mb-6" />

        {/* Live Playable Game Stage */}
        <section
          aria-label={game.name}
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 sm:p-7 shadow-xl shadow-slate-200/40 dark:shadow-none mb-10"
        >
          <GameArena slug={game.slug} />
        </section>

        {/* Rules & Tips */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mb-3">
              How to Play
            </h2>
            <ul className="space-y-2.5">
              {game.instructions.map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-6">
            <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-3">
              <Lightbulb size={17} className="text-amber-500" />
              Pro Tips
            </h2>
            <ul className="space-y-2.5">
              {game.tips.map((tip, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Inline Google AdSense Ad Below Rules */}
        <SponsoredAdSection variant="inline" className="my-10" />

        {/* FAQs */}
        {game.faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <HelpCircle size={20} className="text-blue-500" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {game.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-1.5">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* More Games */}
        <section className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              More Mini-Games to Play
            </h2>
            <Link
              href="/games"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <ArrowLeft size={14} />
              <span>All {MINI_GAMES.length} Games</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedGames.map((rel) => (
              <Link
                key={rel.slug}
                href={`/games/${rel.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 hover:border-blue-500/50 transition-colors flex flex-col justify-between"
              >
                <div className="flex items-start gap-3">
                  <GameLogo
                    game={rel}
                    size="sm"
                    className="ring-slate-200 dark:ring-slate-700"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold text-purple-600 dark:text-purple-400">
                      {rel.category}
                    </span>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 mb-1 truncate">
                      {rel.shortName}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                      {rel.tagline}
                    </p>
                  </div>
                </div>
                <span className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                  Play now <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      <SponsoredAdSection />
    </main>
  )
}
