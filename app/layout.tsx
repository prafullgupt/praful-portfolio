import type { Metadata } from "next"
import Script from "next/script"
// @ts-ignore
import "./globals.css"

import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"

import { ThemeProvider } from "@/app/context/ThemeContext"
import AnalyticsProvider from "@/app/components/AnalyticsProvider"
import MetaPixel from "@/app/components/MetaPixel"
import Navbar from "@/app/components/Navbar"
import Footer from "@/app/sections/Footer"
import AIChatbot from "@/app/components/AIChatbot"
import { MetaInfo, StructuredData, adsenseClientId } from "@/lib/MetaInfo"
import { env } from "@/lib/env"

export const metadata = MetaInfo as Metadata

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth dark" suppressHydrationWarning>
      <head suppressHydrationWarning>
        {/* Preconnect & DNS Prefetch to Optimize Third-Party Script Latency */}
        <link rel="preconnect" href="https://pagead2.googlesyndication.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://googleads.g.doubleclick.net" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://pagead2.googlesyndication.com" />
        <link rel="dns-prefetch" href="https://googleads.g.doubleclick.net" />

        {/* Preload Critical Hero Image with High Priority for Instant LCP */}
        <link
          rel="preload"
          as="image"
          href="/images/PrafulGupta-320.webp"
          imageSrcSet="/images/PrafulGupta-320.webp 320w, /images/PrafulGupta-640.webp 640w, /images/PrafulGupta.webp 800w"
          imageSizes="(max-width: 640px) 256px, 288px"
          fetchPriority="high"
        />

        {/* Google Search Console Verification */}
        <meta name="google-site-verification" content="google60d5871884da3454" />
        <meta name="google-site-verification" content="Pm8OWsSbTVBy-y-45hYhCUhRqAUshPTa4p8qyfykuOY" />

        {/* Meta (Facebook) Domain Verification — active when NEXT_PUBLIC_META_DOMAIN_VERIFICATION is set */}
        {env.meta.hasDomainVerification && (
          <meta
            name="facebook-domain-verification"
            content={env.meta.domainVerification}
          />
        )}

        {/* Favicon */}
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/favicon.svg" />

        {/* Google AdSense Official Script */}
        <script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
          crossOrigin="anonymous"
        ></script>
      </head>

      <body className="font-sans antialiased bg-white dark:bg-gray-900 text-slate-900 dark:text-slate-100">
        <ThemeProvider>
          <StructuredData />

          <AnalyticsProvider>
            <div className="min-h-screen flex flex-col w-full overflow-x-clip">
              <Navbar />
              <div className="flex-1">{children}</div>
              <Footer />
              <AIChatbot />
            </div>
          </AnalyticsProvider>
        </ThemeProvider>

        {/* AdSense Non-Personalized Config (afterInteractive prevents <head> hydration mismatch) */}
        <Script id="adsense-npa-config" strategy="afterInteractive">
          {`window.adsbygoogle = window.adsbygoogle || []; window.adsbygoogle.requestNonPersonalizedAds = 1;`}
        </Script>

        {/* Meta (Facebook) Pixel — active when NEXT_PUBLIC_META_PIXEL_ID is configured */}
        {/* <MetaPixel /> */}

        {/* Vercel Analytics */}
        <Analytics mode="production" debug={false} />

        {/* Vercel Speed Insights */}
        <SpeedInsights debug={false} />
      </body>
    </html>
  )
}
