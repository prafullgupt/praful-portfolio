import Link from "next/link"
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react"
import { BLOG_POSTS } from "@/lib/blog-data"

export default function FeaturedArticles() {
  const topPosts = BLOG_POSTS.slice(0, 6)

  return (
    <section
      id="articles"
      className="py-14 sm:py-24 bg-white dark:bg-gray-900 border-t border-slate-200/70 dark:border-slate-800/80 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-xs font-bold mb-3">
              <BookOpen size={14} />
              <span>Technical Guides &amp; Playbooks</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Engineering{" "}
              <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-400 dark:via-indigo-400 dark:to-purple-400 bg-clip-text text-transparent">
                Blog &amp; Insights
              </span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-2xl mt-2 leading-relaxed">
              Deep-dive articles on React Native &amp; Flutter architecture, FinTech &amp; payment security, Multimodal AI Vision integration, and Next.js SEO engineering.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold transition-colors w-max flex-shrink-0"
          >
            <span>View All {BLOG_POSTS.length} Guides</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="flex items-center justify-between mb-3 md:hidden">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Featured Guides
          </span>
          <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
            Swipe guides →
          </span>
        </div>

        <div className="flex overflow-x-auto overscroll-x-contain snap-x snap-proximity gap-4 pb-2 -mx-4 px-4 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-6 scrollbar-none">
          {topPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group w-[82vw] max-w-[330px] md:w-auto md:max-w-none snap-start flex-shrink-0 rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/50 p-5 sm:p-6 hover:bg-white dark:hover:bg-slate-800 hover:shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-3">
                  <span className="px-2.5 py-1 rounded-full font-bold bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                    <Clock size={12} />
                    {post.readingTime}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug mb-2.5 line-clamp-2">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200/70 dark:border-slate-700/60 flex items-center justify-between text-xs">
                <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                  <Calendar size={12} />
                  {post.updatedAt}
                </span>
                <span className="font-bold text-blue-600 dark:text-blue-400 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Read Guide <ArrowRight size={13} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
