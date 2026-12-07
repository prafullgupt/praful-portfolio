import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, ShieldCheck } from "lucide-react"
import { DEVELOPER_TOOLS, getToolBySlug } from "@/lib/tools-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ToolWorkspace from "@/app/components/tools/ToolWorkspace"
import ShareButtons from "@/app/components/ShareButtons"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export function generateStaticParams() {
  return DEVELOPER_TOOLS.map((tool) => ({
    slug: tool.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    return buildPageMetadata({
      title: "Tool Not Found",
      description: "The requested developer utility could not be found.",
      path: "/tools",
    })
  }

  return buildPageMetadata({
    title: `${tool.name} — Free Online Tool`,
    description: tool.description,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  })
}

export default async function ToolDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const tool = getToolBySlug(slug)

  if (!tool) {
    notFound()
  }

  const relatedTools = DEVELOPER_TOOLS.filter((t) => t.slug !== tool.slug).slice(0, 3)

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: tool.name,
        url: `${siteUrl}/tools/${tool.slug}`,
        applicationCategory: "DeveloperApplication",
        operatingSystem: "Any (Web Browser)",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
        },
        description: tool.description,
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
          { "@type": "ListItem", position: 2, name: "Tools", item: `${siteUrl}/tools` },
          {
            "@type": "ListItem",
            position: 3,
            name: tool.shortName,
            item: `${siteUrl}/tools/${tool.slug}`,
          },
        ],
      },
      ...(tool.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: tool.faqs.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
          ]
        : []),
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
              <Link href="/tools" className="hover:text-blue-600 dark:hover:text-blue-400">
                Developer Tools
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 dark:text-slate-200 font-medium">{tool.shortName}</li>
          </ol>
        </nav>

        <header className="mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
              {tool.category}
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60">
              <ShieldCheck size={13} />
              {tool.badge}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            {tool.name}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
            {tool.description}
          </p>
          <ShareButtons
            title={tool.shortName}
            path={`/tools/${tool.slug}`}
            shareText={`Try this free ${tool.shortName} tool (no login, 100% browser-based):`}
          />
        </header>

        <section
          aria-label={tool.name}
          className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5 sm:p-7 shadow-xl shadow-slate-200/40 dark:shadow-none mb-10"
        >
          <ToolWorkspace slug={tool.slug} />
        </section>

        <SponsoredAdSection variant="inline" className="my-10" />

        <section className="space-y-8 mb-12">
          {tool.guideSections.map((sec, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-6 sm:p-8"
            >
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white mb-3">
                {sec.heading}
              </h2>
              <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                {sec.body.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
              </div>
              {sec.bullets && (
                <ul className="mt-4 space-y-2">
                  {sec.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </section>

        {tool.faqs.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
              <HelpCircle size={20} className="text-blue-500" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {tool.faqs.map((faq, idx) => (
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

        <section className="pt-8 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              More Developer Utilities
            </h2>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              <ArrowLeft size={14} />
              <span>All Tools</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedTools.map((rel) => (
              <Link
                key={rel.slug}
                href={`/tools/${rel.slug}`}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-5 hover:border-blue-500/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mt-1 mb-1.5">
                    {rel.shortName}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                    {rel.tagline}
                  </p>
                </div>
                <span className="mt-3 text-xs font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1">
                  Open tool <ArrowRight size={12} />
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
