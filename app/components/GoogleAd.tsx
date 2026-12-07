"use client"

import { useEffect, useRef, useState } from "react"

export type AdSlotStatus = "pending" | "filled" | "unfilled"

declare global {
  interface Window {
    adsbygoogle: unknown[] & { requestNonPersonalizedAds?: number }
  }
}

interface GoogleAdProps {
  slot: string
  format?: string
  responsive?: boolean
  className?: string
  onStatusChange?: (status: AdSlotStatus) => void
}

function detectAdSlotStatus(insEl: HTMLModElement): AdSlotStatus {
  const attr = insEl.getAttribute("data-ad-status")
  if (attr === "filled") return "filled"
  if (attr === "unfilled" || attr === "unfill-optimized") return "unfilled"

  const frame = insEl.querySelector("iframe")
  if (frame && frame.getBoundingClientRect().height >= 20) {
    return "filled"
  }
  return "pending"
}

export default function GoogleAd({
  slot,
  format = "auto",
  responsive = true,
  className = "",
  onStatusChange,
}: GoogleAdProps) {
  const insRef = useRef<HTMLModElement>(null)
  const [status, setStatus] = useState<AdSlotStatus>("pending")
  const onStatusChangeRef = useRef(onStatusChange)

  useEffect(() => {
    onStatusChangeRef.current = onStatusChange
  }, [onStatusChange])

  const client =
    process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID || "ca-pub-6386302858967654"

  useEffect(() => {
    const insEl = insRef.current
    if (!client || typeof window === "undefined" || !insEl) return

    const syncStatus = () => {
      const next = detectAdSlotStatus(insEl)
      setStatus(next)
      onStatusChangeRef.current?.(next)
    }

    const mutationObserver = new MutationObserver(syncStatus)
    mutationObserver.observe(insEl, {
      attributes: true,
      attributeFilter: ["data-ad-status"],
      childList: true,
      subtree: true,
    })

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(syncStatus) : null
    resizeObserver?.observe(insEl)

    if (!insEl.getAttribute("data-adsbygoogle-status")) {
      try {
        window.adsbygoogle = window.adsbygoogle || []
        window.adsbygoogle.requestNonPersonalizedAds = 1
        window.adsbygoogle.push({})
      } catch {
        syncStatus()
      }
    }

    syncStatus()

    return () => {
      mutationObserver.disconnect()
      resizeObserver?.disconnect()
    }
  }, [client, slot])

  if (!client || !slot) {
    return null
  }

  if (status === "unfilled") {
    return null
  }

  return (
    <aside
      aria-label="Advertisement"
      className={
        status === "filled"
          ? `google-ad rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 overflow-hidden ${className}`
          : "google-ad w-full"
      }
    >
      {status === "filled" && (
        <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500 text-center mb-2">
          Advertisement
        </p>
      )}
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </aside>
  )
}
