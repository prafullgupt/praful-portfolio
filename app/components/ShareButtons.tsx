"use client"

import { useState } from "react"
import { Check, Copy, Linkedin, MessageCircle, Share2 } from "lucide-react"
import { siteUrl } from "@/lib/MetaInfo"

interface ShareButtonsProps {
  title: string
  path: string
  shareText?: string
  label?: string
  compact?: boolean
  className?: string
}

export default function ShareButtons({
  title,
  path,
  shareText,
  label = "Share",
  compact = false,
  className = "",
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false)

  const normalizedPath = path.startsWith("/") ? path : `/${path}`
  const shareUrl =
    typeof window !== "undefined" && window.location?.origin
      ? `${window.location.origin}${normalizedPath}`
      : `${siteUrl.replace(/\/$/, "")}${normalizedPath}`

  const text = shareText || title
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${text}\n${shareUrl}`)}`
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`
  const xHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${shareUrl}`.trim())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback ignored when clipboard API is blocked
    }
  }

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mr-1">
        <Share2 size={13} />
        <span>{label}:</span>
      </span>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/70 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold transition-colors"
        aria-label={`Share ${title} on WhatsApp`}
      >
        <MessageCircle size={13} />
        {!compact && <span>WhatsApp</span>}
      </a>

      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-900/70 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-300 text-xs font-bold transition-colors"
        aria-label={`Share ${title} on LinkedIn`}
      >
        <Linkedin size={13} />
        {!compact && <span>LinkedIn</span>}
      </a>

      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors"
        aria-label={`Share ${title} on X`}
      >
        <span className="font-black leading-none">𝕏</span>
        {!compact && <span>Post</span>}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors"
        aria-label="Copy share link"
      >
        {copied ? (
          <>
            <Check size={13} className="text-emerald-500" />
            <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
          </>
        ) : (
          <>
            <Copy size={13} />
            <span>{compact ? "Copy" : "Copy Link"}</span>
          </>
        )}
      </button>
    </div>
  )
}
