import type { Metadata } from "next"
import Link from "next/link"
import { BookOpen, Code2, Cpu, Wrench } from "lucide-react"
import { BLOG_POSTS, getBlogCategories } from "@/lib/blog-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import BlogListClient from "@/app/components/BlogListClient"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog & Technical Guides",
  description:
    "In-depth production engineering guides by Praful Gupta covering React Native 60fps performance, Multimodal AI Vision integration, FinTech security, Android Kotlin MVVM & Crashlytics, Next.js 15 SEO, and app store releases.",
  path: "/blog",
  keywords: [
    "React Native blog",
    "FinTech mobile security",
    "Android engineering guides",
    "AI Vision mobile tutorials",
    "Next.js SEO guide",
  ],
})

export default function BlogPage() {
  const categories = getBlogCategories()

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Praful Gupta Engineering Blog",
    url: `${siteUrl}/blog`,
    description:
      "Production engineering guides on React Native, FinTech security, Android Kotlin, Next.js 15, and AI integration.",
    author: {
      "@type": "Person",
      name: "Praful Gupta",
      url: `${siteUrl}/about`,
    },
    blogPost: BLOG_POSTS.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
    })),
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-xs font-bold mb-4">
            <BookOpen size={14} />
            <span>Technical Publications &amp; Engineering Playbooks</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Mobile, FinTech, AI &amp; Web{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
              Engineering Blog
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
            Practical architecture guides, debugging postmortems, and production code patterns distilled from 8+ years of building live React Native apps, FinTech lending &amp; banking systems, AI vision products, and high-traffic Next.js platforms.
          </p>

          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-blue-950/60 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <Wrench size={14} />
              <span>Explore Free Developer Tools</span>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-purple-50 dark:hover:bg-purple-950/60 hover:text-purple-600 dark:hover:text-purple-400 transition-colors"
            >
              <Code2 size={14} />
              <span>View Production Case Studies</span>
            </Link>
          </div>
        </div>

        <BlogListClient posts={BLOG_POSTS} categories={categories} />

        <section className="mt-16 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6 sm:p-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0">
              <Cpu size={20} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1">
                Editorial Focus &amp; Ongoing Updates
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every article on this site is written from first-hand implementation experience across React Native, FinTech Android architecture, iOS release engineering, and Next.js App Router systems. Guides are updated regularly as platform SDKs, Play Store policies, and security best practices evolve.
              </p>
            </div>
          </div>
        </section>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
