import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  HelpCircle,
  Info,
  Lightbulb,
  ListChecks,
  Tag,
  Wrench,
} from "lucide-react"
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import CodeBlock from "@/app/components/CodeBlock"
import ShareButtons from "@/app/components/ShareButtons"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "The requested engineering guide could not be found.",
      path: "/blog",
    })
  }

  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    keywords: post.tags,
    type: "article",
  })
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getBlogPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          "@type": "Person",
          name: "Praful Gupta",
          url: `${siteUrl}/about`,
        },
        publisher: {
          "@type": "Person",
          name: "Praful Gupta",
          url: siteUrl,
        },
        mainEntityOfPage: `${siteUrl}/blog/${post.slug}`,
        keywords: post.tags.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${siteUrl}/blog/${post.slug}`,
          },
        ],
      },
      ...(post.faqs.length > 0
        ? [
            {
              "@type": "FAQPage",
              mainEntity: post.faqs.map((faq) => ({
                "@type": "Question",
                name: faq.q,
                acceptedAnswer: {
                  "@type": "Answer",
                  text: faq.a,
                },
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
            </li>
            <li>/</li>
            <li>
              <Link href="/blog" className="hover:text-blue-600 dark:hover:text-blue-400">
                Blog
              </Link>
            </li>
            <li>/</li>
            <li className="text-slate-700 dark:text-slate-200 font-medium truncate max-w-xs sm:max-w-md">
              {post.category}
            </li>
          </ol>
        </nav>

        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/80 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800/60">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Calendar size={13} />
              Published {post.publishedAt} • Updated {post.updatedAt}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Clock size={13} />
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-5">
            {post.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            {post.excerpt}
          </p>

          <div className="flex items-center justify-between flex-wrap gap-4 py-4 border-y border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-blue-500/40 flex-shrink-0">
                <picture>
                  <source type="image/webp" srcSet="/images/PrafulGupta-96.webp" />
                  <img
                    src="/images/PrafulGupta-96.png"
                    width={44}
                    height={44}
                    alt="Praful Gupta"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <Link
                  href="/about"
                  className="text-sm font-bold text-slate-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Praful Gupta
                </Link>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Senior Software Engineer &amp; Team Leader (8+ Years)
                </p>
              </div>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400"
            >
              <ArrowLeft size={14} />
              <span>All Articles</span>
            </Link>
          </div>

          <div className="mt-4">
            <ShareButtons
              title={post.title}
              path={`/blog/${post.slug}`}
              shareText={`Great engineering guide by Praful Gupta: ${post.title}`}
            />
          </div>
        </header>

        <section className="mb-10 rounded-3xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-800/60 p-6 sm:p-7">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-4">
            <ListChecks size={20} className="text-blue-600 dark:text-blue-400" />
            Key Engineering Takeaways
          </h2>
          <ul className="space-y-2.5">
            {post.keyTakeaways.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed"
              >
                <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav
          aria-label="Table of Contents"
          className="mb-10 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 p-5"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            In This Guide
          </p>
          <ul className="space-y-1.5 text-xs sm:text-sm">
            {post.sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  {section.heading}
                </a>
              </li>
            ))}
            {post.faqs.length > 0 && (
              <li>
                <a
                  href="#article-faqs"
                  className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                >
                  Frequently Asked Questions
                </a>
              </li>
            )}
          </ul>
        </nav>

        <div className="space-y-10">
          {post.sections.map((section, idx) => (
            <div key={section.id}>
              <section id={section.id} className="scroll-mt-24">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
                  {section.heading}
                </h2>

                <div className="space-y-4 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2.5 pl-1">
                    {section.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-slate-700 dark:text-slate-300"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 flex-shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {section.code && (
                  <CodeBlock
                    snippet={section.code.snippet}
                    language={section.code.language}
                    filename={section.code.filename}
                  />
                )}

                {section.callout && (
                  <div
                    className={`mt-5 rounded-2xl p-5 border ${
                      section.callout.type === "warning"
                        ? "bg-amber-50/70 dark:bg-amber-950/30 border-amber-300/80 dark:border-amber-800/60"
                        : section.callout.type === "tip"
                          ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300/80 dark:border-emerald-800/60"
                          : "bg-slate-50 dark:bg-slate-800/70 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                      {section.callout.type === "warning" ? (
                        <AlertTriangle size={16} className="text-amber-500" />
                      ) : section.callout.type === "tip" ? (
                        <Lightbulb size={16} className="text-emerald-500" />
                      ) : (
                        <Info size={16} className="text-blue-500" />
                      )}
                      <span>{section.callout.title}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {section.callout.text}
                    </p>
                  </div>
                )}
              </section>

              {idx === 1 && <SponsoredAdSection variant="inline" className="my-8" />}
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">
            Topics:
          </span>
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-300"
            >
              <Tag size={11} />
              {tag}
            </span>
          ))}
        </div>

        <section className="mt-8 rounded-3xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/60 dark:bg-emerald-950/20 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
              Interactive Next Step
            </p>
            <p className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white mt-0.5">
              {post.relatedToolLabel
                ? "Try the matching free browser utility or download starter checklists"
                : "Download free starter kits, checklists & AI rules"}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 flex-shrink-0">
            {post.relatedToolHref && (
              <Link
                href={post.relatedToolHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
              >
                <Wrench size={13} />
                <span>{post.relatedToolLabel}</span>
              </Link>
            )}
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold"
            >
              <span>Free Starter Kits</span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </section>

        {post.faqs.length > 0 && (
          <section id="article-faqs" className="mt-12 scroll-mt-24">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mb-5">
              <HelpCircle size={22} className="text-blue-500" />
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {post.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-5"
                >
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mb-2">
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

        <section className="mt-12 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/70 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-blue-500/40 flex-shrink-0">
            <picture>
              <source type="image/webp" srcSet="/images/PrafulGupta-96.webp" />
              <img
                src="/images/PrafulGupta-96.png"
                width={64}
                height={64}
                alt="Praful Gupta"
                className="w-full h-full object-cover"
              />
            </picture>
          </div>
          <div className="flex-1">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
              Written by Praful Gupta
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1 mb-3">
              Senior Software Engineer at Samcint Solutions (CreditMitra) and Mobile/Full-Stack Architect with 8+ years of experience across React Native, Android (Java/Kotlin), Next.js, FinTech, and AI products.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/about" className="text-blue-600 dark:text-blue-400 hover:underline">
                Full Bio &amp; Career →
              </Link>
              <Link href="/contact" className="text-emerald-600 dark:text-emerald-400 hover:underline">
                Schedule Consultation →
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              More Engineering Guides
            </h2>
            <Link
              href="/blog"
              className="text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
            >
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedPosts.map((rel) => (
              <Link
                key={rel.slug}
                href={`/blog/${rel.slug}`}
                className="group rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-5 hover:border-blue-500/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400">
                    {rel.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-1.5 mb-2 line-clamp-3">
                    {rel.title}
                  </h3>
                </div>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  Read guide <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </article>
      <SponsoredAdSection />
    </main>
  )
}
