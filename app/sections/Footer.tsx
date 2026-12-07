"use client"

import Link from "next/link"
import { ArrowUp, Github, Linkedin, Mail, MapPin, ShieldCheck } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { BLOG_POSTS } from "@/lib/blog-data"
import { DEVELOPER_TOOLS } from "@/lib/tools-data"
import { MINI_GAMES } from "@/lib/games-data"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pt-16 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="flex items-center gap-3 w-max">
              <div className="relative w-10 h-10 rounded-full overflow-hidden border border-blue-400/50 flex-shrink-0 shadow-sm">
                <picture>
                  <source type="image/webp" srcSet="/images/PrafulGupta-96.webp" />
                  <img
                    src="/images/PrafulGupta-96.png"
                    width={40}
                    height={40}
                    alt="Praful Gupta (प्रफुल गुप्ता) - Official Portfolio"
                    title="Praful Gupta - Senior Software Engineer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </picture>
              </div>
              <div>
                <p className="text-base font-bold text-white">{personalInfo.name}</p>
                <p className="text-xs text-blue-400 font-medium">
                  Senior Software Engineer &amp; Team Leader
                </p>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Building scalable FinTech &amp; React Native mobile apps, Next.js web platforms, and privacy-first developer utilities backed by 8+ years of production engineering experience.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-400">
              <MapPin size={14} className="text-blue-400 flex-shrink-0" />
              <span>Noida / Meerut (Delhi NCR), India</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
                aria-label="Email Praful Gupta"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Site Navigation
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link href="/" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Home Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-400 hover:text-blue-400 transition-colors">
                  About &amp; Career
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Project Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Engineering Blog
                </Link>
              </li>
              <li>
                <Link href="/tools" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Developer Tools
                </Link>
              </li>
              <li>
                <Link href="/games" className="text-slate-400 hover:text-purple-400 transition-colors">
                  Play {MINI_GAMES.length} Mini-Games
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-slate-400 hover:text-emerald-400 transition-colors">
                  Free Starter Kits
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Services &amp; Estimator
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-blue-400 transition-colors">
                  Contact Me
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Engineering Guides */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Popular Guides &amp; Tools
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              {BLOG_POSTS.slice(0, 3).map((post) => (
                <li key={post.slug}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-slate-400 hover:text-blue-400 transition-colors line-clamp-1"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
              {DEVELOPER_TOOLS.slice(0, 3).map((tool) => (
                <li key={tool.slug}>
                  <Link
                    href={`/tools/${tool.slug}`}
                    className="text-slate-400 hover:text-emerald-400 transition-colors line-clamp-1"
                  >
                    Tool: {tool.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal & Compliance Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-400" />
              Legal &amp; Compliance
            </h3>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Editorial &amp; Tool Disclaimer
                </Link>
              </li>
              <li>
                <a
                  href="/resume/Praful_Gupta_Resume.pdf"
                  download
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  Download Resume (PDF)
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-slate-400 hover:text-blue-400 transition-colors"
                >
                  XML Sitemap
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-xs sm:text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved. Built with Next.js &amp; TypeScript.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-xs font-semibold transition-colors"
            aria-label="Scroll to top"
          >
            <ArrowUp size={15} />
            <span>Back to Top</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
