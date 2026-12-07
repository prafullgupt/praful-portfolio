"use client"

import { useState } from "react"
import GoogleAd, { type AdSlotStatus } from "./GoogleAd"

interface SponsoredAdSectionProps {
  slot?: string
  format?: string
  responsive?: boolean
  variant?: "banner" | "inline"
  className?: string
}

export default function SponsoredAdSection({
  slot = "2435282524",
  format = "auto",
  responsive = true,
  variant = "banner",
  className = "",
}: SponsoredAdSectionProps) {
  const [status, setStatus] = useState<AdSlotStatus>("pending")

  if (status === "unfilled") {
    return null
  }

  if (variant === "inline") {
    return (
      <GoogleAd
        slot={slot}
        format={format}
        responsive={responsive}
        onStatusChange={setStatus}
        className={status === "filled" ? className : ""}
      />
    )
  }

  return (
    <section
      aria-label="Sponsored Advertisement"
      className={
        status === "filled"
          ? `bg-slate-50 dark:bg-gray-950 border-t border-slate-200/80 dark:border-slate-800/80 py-8 ${className}`
          : "w-full"
      }
    >
      <div className={status === "filled" ? "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" : "max-w-7xl mx-auto"}>
        <GoogleAd
          slot={slot}
          format={format}
          responsive={responsive}
          onStatusChange={setStatus}
          className={status === "filled" ? "!bg-white dark:!bg-slate-800/60 !border-slate-200 dark:!border-slate-700/80" : ""}
        />
      </div>
    </section>
  )
}
