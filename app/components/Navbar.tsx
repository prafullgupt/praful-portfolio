"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion } from "framer-motion"
import {
  BookOpen,
  Compass,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Moon,
  Sun,
  User,
  Wrench,
  type LucideIcon,
} from "lucide-react"
import { personalInfo, navLinks } from "@/lib/data"
import { useTheme } from "@/app/context/ThemeContext"

const MOBILE_NAV_ICONS: Record<string, LucideIcon> = {
  "/": Home,
  "/about": User,
  "/projects": Layers,
  "/blog": BookOpen,
  "/tools": Wrench,
  "/contact": Mail,
}

export default function Navbar() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const { darkMode, toggleDarkMode } = useTheme()

  const isLightMode = !darkMode
  const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/+$/, "")

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const isRouteActive = (href: string) => {
    if (href === "/") return normalizedPath === "/"
    return normalizedPath === href || normalizedPath.startsWith(`${href}/`)
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || normalizedPath !== "/"
            ? darkMode
              ? "bg-gray-900/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
              : "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-200/40"
            : darkMode
              ? "bg-gray-950/85 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none border-b border-white/10 lg:border-b-0"
              : "bg-white/90 lg:bg-transparent backdrop-blur-xl lg:backdrop-blur-none border-b border-slate-200/70 lg:border-b-0 shadow-sm lg:shadow-none"
        }`}
      >
        <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 sm:h-[72px]">
            {/* Left: Photo + Name (plus desktop social icons) */}
            <div className="flex items-center gap-4 sm:gap-5">
              <Link
                href="/"
                className="flex items-center gap-2.5 text-lg sm:text-xl font-bold active:scale-95 transition-transform"
              >
                <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-blue-500/45 flex-shrink-0 shadow-sm">
                  <picture>
                    <source type="image/webp" srcSet="/images/PrafulGupta-96.webp" />
                    <img
                      src="/images/PrafulGupta-96.png"
                      width={36}
                      height={36}
                      alt="Praful Gupta (प्रफुल गुप्ता) - Senior Mobile & Web Developer"
                      title="Praful Gupta (प्रफुल गुप्ता)"
                      loading="eager"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </picture>
                </div>
                <span
                  className={`bg-gradient-to-r ${
                    isLightMode
                      ? "from-blue-600 via-indigo-600 to-purple-600"
                      : "from-blue-400 via-purple-400 to-pink-400"
                  } bg-clip-text text-transparent transition-all duration-300 tracking-tight`}
                >
                  {personalInfo.name}
                </span>
              </Link>

              <div className="hidden lg:flex items-center gap-1">
                <SocialIcon
                  href={personalInfo.github}
                  icon={<Github size={18} />}
                  label="GitHub Profile"
                  isLightMode={isLightMode}
                />
                <SocialIcon
                  href={personalInfo.linkedin}
                  icon={<Linkedin size={18} />}
                  label="LinkedIn Profile"
                  isLightMode={isLightMode}
                />
              </div>
            </div>

            {/* Right (Desktop): Pill Navigation Menu + Theme Toggle */}
            <div className="hidden lg:flex items-center gap-3">
              <div
                className={`flex items-center backdrop-blur-md border rounded-full px-2 py-1.5 transition-all duration-300 ${
                  isLightMode
                    ? "bg-slate-100/90 border-slate-200/80"
                    : "bg-white/5 border-white/10"
                }`}
              >
                {navLinks.map((link) => {
                  const isActive = isRouteActive(link.href)
                  return (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                        isActive
                          ? isLightMode
                            ? "text-slate-900 font-semibold"
                            : "text-white font-semibold"
                          : isLightMode
                            ? "text-slate-600 hover:text-slate-900"
                            : "text-gray-300 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          className={`absolute inset-0 rounded-full border ${
                            isLightMode
                              ? "bg-white border-blue-200 shadow-sm"
                              : "bg-gradient-to-r from-blue-500/30 to-purple-500/30 border-blue-400/30"
                          }`}
                          transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        />
                      )}
                      <span className="relative z-10">{link.name}</span>
                    </Link>
                  )
                })}
              </div>

              <ThemeToggleButton
                darkMode={darkMode}
                toggleDarkMode={toggleDarkMode}
                isLightMode={isLightMode}
              />
            </div>

            {/* Right (Phone View Only): Native App Dark/Light Mode Icon Button */}
            <div className="flex items-center lg:hidden">
              <ThemeToggleButton
                darkMode={darkMode}
                toggleDarkMode={toggleDarkMode}
                isLightMode={isLightMode}
                mobileSurface
              />
            </div>
          </div>
        </nav>
      </header>

      {/* Native App Floating Bottom Tab Dock (Phone View Only) */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-2.5 inset-x-3 max-w-md mx-auto z-50 lg:hidden pb-[env(safe-area-inset-bottom)]"
      >
        <div
          className={`rounded-[24px] backdrop-blur-2xl border px-1.5 py-1.5 grid grid-cols-6 gap-0.5 transition-all duration-300 ${
            isLightMode
              ? "bg-white/92 border-slate-200/95 shadow-[0_10px_35px_-5px_rgba(15,23,42,0.18),0_2px_10px_rgba(37,99,235,0.08)]"
              : "bg-slate-950/92 border-white/15 shadow-[0_12px_40px_-5px_rgba(0,0,0,0.75),0_0_20px_rgba(56,189,248,0.12)]"
          }`}
        >
          {navLinks.map((link) => {
            const Icon = MOBILE_NAV_ICONS[link.href] || Compass
            const isActive = isRouteActive(link.href)
            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`group flex flex-col items-center justify-center gap-1 py-1 rounded-2xl transition-all duration-200 active:scale-90 ${
                  isActive
                    ? isLightMode
                      ? "text-blue-600"
                      : "text-cyan-400"
                    : isLightMode
                      ? "text-slate-500 hover:text-slate-900"
                      : "text-slate-400 hover:text-white"
                }`}
              >
                <div className="relative w-10 h-7 flex items-center justify-center">
                  {isActive && (
                    <motion.span
                      layoutId="activeMobileNavPill"
                      className={`absolute inset-0 rounded-full ${
                        isLightMode
                          ? "bg-gradient-to-r from-blue-600 to-indigo-600 shadow-md shadow-blue-500/35"
                          : "bg-gradient-to-r from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/30"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 28 }}
                    />
                  )}
                  <Icon
                    size={17}
                    strokeWidth={isActive ? 2.4 : 1.9}
                    className={`relative z-10 flex-shrink-0 transition-transform duration-200 ${
                      isActive ? "text-white scale-105" : ""
                    }`}
                  />
                </div>
                <span
                  className={`text-[10px] leading-none tracking-tight whitespace-nowrap ${
                    isActive ? "font-bold" : "font-medium"
                  }`}
                >
                  {link.name}
                </span>
              </Link>
            )
          })}
        </div>
      </nav>
    </>
  )
}

function SocialIcon({
  href,
  icon,
  label,
  isLightMode,
}: {
  href: string
  icon: React.ReactNode
  label: string
  isLightMode: boolean
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`p-2 rounded-lg transition-colors duration-200 ${
        isLightMode
          ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          : "text-gray-300 hover:text-white hover:bg-white/10"
      }`}
      aria-label={label}
      title={label}
    >
      {icon}
    </a>
  )
}

function ThemeToggleButton({
  darkMode,
  toggleDarkMode,
  isLightMode,
  mobileSurface = false,
}: {
  darkMode: boolean
  toggleDarkMode: () => void
  isLightMode: boolean
  mobileSurface?: boolean
}) {
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`p-2.5 rounded-full transition-all duration-200 active:scale-90 ${
        isLightMode
          ? mobileSurface
            ? "w-10 h-10 flex items-center justify-center text-slate-700 hover:text-slate-900 bg-slate-100/90 hover:bg-slate-200/80 border border-slate-200/90 shadow-sm"
            : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          : mobileSurface
            ? "w-10 h-10 flex items-center justify-center text-cyan-300 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 shadow-sm"
            : "text-gray-300 hover:text-white hover:bg-white/10"
      }`}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {!darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
