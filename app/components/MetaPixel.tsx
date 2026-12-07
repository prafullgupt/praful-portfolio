"use client"

import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import Script from "next/script"
import { env } from "@/lib/env"

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void
    _fbq?: unknown
  }
}

/**
 * Dispatches a standard Meta Pixel event when NEXT_PUBLIC_META_PIXEL_ID is configured.
 */
export function trackMetaEvent(
  eventName: string,
  params?: Record<string, string | number | boolean>
) {
  if (!env.meta.isConfigured || typeof window === "undefined") return
  if (typeof window.fbq === "function") {
    if (params) {
      window.fbq("track", eventName, params)
    } else {
      window.fbq("track", eventName)
    }
  }
}

export default function MetaPixel() {
  const pathname = usePathname()
  const lastTrackedPathRef = useRef<string>(pathname)

  useEffect(() => {
    if (!env.meta.isConfigured) return
    if (pathname === lastTrackedPathRef.current) return

    lastTrackedPathRef.current = pathname
    if (typeof window !== "undefined" && typeof window.fbq === "function") {
      window.fbq("track", "PageView")
    }
  }, [pathname])

  if (!env.meta.isConfigured) {
    return null
  }

  const pixelId = env.meta.pixelId

  return (
    <>
      <Script id="meta-pixel-init" strategy="afterInteractive">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${pixelId}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  )
}
