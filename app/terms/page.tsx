import type { Metadata } from "next"
import Link from "next/link"
import { FileText } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Terms of Service",
  description:
    "Terms of Service governing access to Praful Gupta's portfolio, technical engineering guides, code snippets, and free client-side developer utilities.",
  path: "/terms",
  keywords: ["Terms of Service", "Terms and Conditions", "Praful Gupta Portfolio"],
})

export default function TermsPage() {
  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-700 dark:text-blue-400 text-xs font-bold mb-4">
            <FileText size={14} />
            <span>Website Terms</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Terms of Service
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Last Updated: December 6, 2026 • Applicable to {siteUrl}
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using {siteUrl}, including its engineering blog articles, case studies, and interactive developer utilities, you agree to comply with these Terms of Service and all applicable laws. If you do not agree with these terms, please discontinue use of the site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Intellectual Property &amp; Educational Code Examples
            </h2>
            <p>
              Unless otherwise noted, all editorial articles, branding, visual layouts, and original writing on this website belong to {personalInfo.name}. Short technical code snippets published within <Link href="/blog" className="text-blue-600 dark:text-blue-400 hover:underline">Engineering Blog</Link> guides may be referenced or adapted in your personal and commercial software projects without prior written permission, provided you do not republish entire articles verbatim on competing domains.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              3. Use of Free Interactive Developer Tools
            </h2>
            <p>
              The browser-based developer tools under <Link href="/tools" className="text-blue-600 dark:text-blue-400 hover:underline">/tools</Link> are provided free of charge on an &ldquo;as-is&rdquo; and &ldquo;as-available&rdquo; basis. While care has been taken to ensure formatting, decoding, contrast calculations, and regex evaluations match industry standards, you remain solely responsible for verifying outputs before deploying them to production environments.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              4. External Third-Party Links
            </h2>
            <p>
              This website links to external resources including Google Play Store listings, GitHub repositories, LinkedIn profiles, client websites, and third-party documentation. We have no control over and assume no responsibility for the availability, privacy practices, or content of external websites.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              5. Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              To the maximum extent permitted by applicable law, {personalInfo.name} shall not be liable for any indirect, incidental, or consequential damages resulting from use of this website, technical articles, or developer tools. These terms are governed by the laws of India. For questions, contact{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                {personalInfo.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}

