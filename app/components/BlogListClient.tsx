"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Calendar, Clock, Search, Sparkles, Tag, X } from "lucide-react"
import type { BlogPost } from "@/lib/blog-data"

interface BlogListClientProps {
  posts: BlogPost[]
  categories: string[]
}

export default function BlogListClient({ posts, categories }: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All")
  const [searchQuery, setSearchQuery] = useState<string>("")

  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === "All" || post.category === selectedCategory
    const q = searchQuery.toLowerCase().trim()
    const matchesSearch =
      q === "" ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q)) ||
      post.category.toLowerCase().includes(q)
    return matchesCategory && matchesSearch
  })

  const featuredPosts = posts.filter((p) => p.featured)

  return (
    <div className="space-y-12">
      {selectedCategory === "All" && searchQuery.trim() === "" && featuredPosts.length > 0 && (
        <section aria-labelledby="featured-articles-heading">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles size={18} className="text-amber-500" />
            <h2
              id="featured-articles-heading"
              className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white"
            >
              Featured Engineering Guides
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/70 overflow-hidden shadow-lg shadow-slate-200/40 dark:shadow-none hover:border-blue-500/60 transition-all duration-300"
              >
                <div>
                  <div className={`p-5 bg-slate-900 bg-gradient-to-br ${post.gradient} text-white`}>
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold mb-3">
                      <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                        {post.category}
                      </span>
                      <span className="flex items-center gap-1 text-white/90">
                        <Clock size={12} />
                        {post.readingTime}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold leading-snug line-clamp-3">
                      {post.title}
                    </h3>
                  </div>

                  <div className="p-5">
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between text-xs">
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                    <Calendar size={13} />
                    {post.updatedAt}
                  </span>
                  <span className="font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Guide <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <div className="bg-slate-50 dark:bg-slate-800/80 rounded-2xl p-4 sm:p-5 border border-slate-200 dark:border-slate-700 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {["All", ...categories].map((category) => {
            const active = selectedCategory === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-blue-400"
                }`}
              >
                {category}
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
            placeholder="Search guides, topics, tags..."
            aria-label="Search engineering articles"
            className="w-full pl-9 pr-8 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              aria-label="Clear article search"
            >
              <X size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Article Cards */}
      {filteredPosts.length === 0 ? (
        <div className="text-center py-14 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No articles found matching &ldquo;{searchQuery}&rdquo;.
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 p-6 shadow-sm hover:shadow-xl hover:border-blue-500/50 transition-all duration-300"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 dark:bg-blue-950/70 text-blue-600 dark:text-blue-400 border border-blue-200/70 dark:border-blue-800/60">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {post.publishedAt}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={12} />
                      {post.readingTime}
                    </span>
                  </div>
                </div>

                <Link href={`/blog/${post.slug}`}>
                  <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-3">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {post.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-900 text-[11px] font-medium text-slate-600 dark:text-slate-300"
                    >
                      <Tag size={10} />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  By Praful Gupta
                </span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Read Full Article</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}
