"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, Mail, Sun, Moon, Github, Linkedin, FileText } from "lucide-react"
import { personalInfo, navLinks } from "@/lib/data"
import { useTheme } from "@/app/context/ThemeContext"

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { darkMode, toggleDarkMode } = useTheme()

  const isLightMode = !darkMode

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || pathname !== "/"
          ? darkMode
            ? "bg-gray-900/90 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/20"
            : "bg-white/95 backdrop-blur-xl border-b border-slate-200/80 shadow-md shadow-slate-200/40"
          : isOpen
            ? darkMode
              ? "bg-gray-900/95 backdrop-blur-xl border-b border-white/10"
              : "bg-white/95 backdrop-blur-xl border-b border-slate-200/80"
            : "bg-transparent"
      }`}
    >
      <nav aria-label="Primary Navigation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-18">
          {/* Left: Logo + Social Icons */}
          <div className="flex items-center gap-4 sm:gap-5">
            <Link
              href="/"
              className="flex items-center gap-2.5 text-lg sm:text-xl font-bold"
            >
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-blue-500/40 flex-shrink-0 shadow-sm">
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
                } bg-clip-text text-transparent transition-all duration-300`}
              >
                {personalInfo.name}
              </span>
            </Link>

            <div className="hidden md:flex items-center gap-1">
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

          {/* Right: Pill Navigation Menu */}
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

          {/* Mobile: Theme Toggle + Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggleButton
              darkMode={darkMode}
              toggleDarkMode={toggleDarkMode}
              isLightMode={isLightMode}
            />
            <button
              type="button"
              className={`p-2 rounded-lg transition-colors ${
                isLightMode
                  ? "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                  : "text-gray-300 hover:text-white hover:bg-white/10"
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className={`lg:hidden backdrop-blur-xl border-t shadow-lg overflow-hidden ${
              isLightMode
                ? "bg-white/95 border-slate-200/80"
                : "bg-gray-900/95 border-white/10"
            }`}
          >
            <div className="px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
              {navLinks.map((link) => {
                const isActive = isRouteActive(link.href)
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                      isActive
                        ? isLightMode
                          ? "text-blue-700 bg-blue-50 font-semibold"
                          : "text-white bg-white/10 font-semibold"
                        : isLightMode
                          ? "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                          : "text-gray-300 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    {link.name}
                  </Link>
                )
              })}

              <div
                className={`pt-4 mt-4 border-t space-y-3 ${
                  isLightMode ? "border-slate-200" : "border-white/10"
                }`}
              >
                <div className="flex items-center gap-3 px-4">
                  <a
                    href={`tel:${personalInfo.phone}`}
                    className={`flex items-center gap-2 transition-colors text-sm ${
                      isLightMode
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Phone size={16} /> {personalInfo.phone}
                  </a>
                </div>
                <div className="flex items-center gap-3 px-4">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className={`flex items-center gap-2 transition-colors text-sm ${
                      isLightMode
                        ? "text-slate-600 hover:text-slate-900"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Mail size={16} /> {personalInfo.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 px-4 pt-2">
                  <SocialIcon
                    href={personalInfo.github}
                    icon={<Github size={18} />}
                    label="GitHub"
                    isLightMode={isLightMode}
                  />
                  <SocialIcon
                    href={personalInfo.linkedin}
                    icon={<Linkedin size={18} />}
                    label="LinkedIn"
                    isLightMode={isLightMode}
                  />
                  <SocialIcon
                    href="/resume/Praful_Gupta_Resume.pdf"
                    icon={<FileText size={18} />}
                    label="Download Resume"
                    isLightMode={isLightMode}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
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
}: {
  darkMode: boolean
  toggleDarkMode: () => void
  isLightMode: boolean
}) {
  return (
    <button
      type="button"
      onClick={toggleDarkMode}
      className={`p-2.5 rounded-full transition-colors duration-200 ${
        isLightMode
          ? "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
          : "text-gray-300 hover:text-white hover:bg-white/10"
      }`}
      aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {!darkMode ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  )
}
