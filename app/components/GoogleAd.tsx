"use client"

import { useEffect, useRef } from "react"

declare global {
  interface Window {
    adsbygoogle: unknown[]
  }
}

interface GoogleAdProps {
  slot: string
  format?: string
  responsive?: boolean
  className?: string
}

export default function GoogleAd({
  slot,
  format = "auto",
  responsive = true,
  className = "",
}: GoogleAdProps) {
  const insRef = useRef<HTMLModElement>(null)
  const client =
    process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID || "ca-pub-6386302858967654"

  useEffect(() => {
    if (!client || typeof window === "undefined") return
    const insEl = insRef.current
    if (!insEl || insEl.getAttribute("data-adsbygoogle-status")) {
      return
    }

    try {
      ;(window.adsbygoogle = window.adsbygoogle || []).push({})
    } catch (error) {
      console.error("AdSense error:", error)
    }
  }, [client, slot])

  if (!client || !slot) {
    return null
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`google-ad rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 overflow-hidden ${className}`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 text-center mb-2">
        Advertisement
      </p>
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{
          display: "block",
          minHeight: "90px",
        }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  )
}