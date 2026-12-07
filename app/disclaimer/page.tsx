import type { Metadata } from "next"
import Link from "next/link"
import { Info } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Editorial & Tool Disclaimer",
  description:
    "Editorial, technical accuracy, security, and advertising disclaimer for Praful Gupta Portfolio, Engineering Blog, and Free Developer Tools.",
  path: "/disclaimer",
  keywords: ["Disclaimer", "Technical Blog Disclaimer", "AdSense Disclosure"],
})

export default function DisclaimerPage() {
  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/70 border border-amber-200 dark:border-amber-800/60 text-amber-700 dark:text-amber-400 text-xs font-bold mb-4">
            <Info size={14} />
            <span>Transparency &amp; Editorial Disclosure</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Disclaimer
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Last Updated: December 6, 2026 • {siteUrl}
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              1. Technical &amp; Professional Information
            </h2>
            <p>
              All guides, code snippets, architectural case studies, and opinions published on this website reflect the personal engineering experience of {personalInfo.name} and are provided strictly for informational and educational purposes. They do not constitute formal legal, financial, compliance, or contractual advice, nor do they represent official statements of current or past employers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Security &amp; Production Verification
            </h2>
            <p>
              Mobile frameworks, SDK APIs, Google Play policies, and App Store guidelines evolve rapidly. Always review official vendor documentation and test thoroughly in staging environments before deploying code patterns or payment/security practices into production systems.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              3. Advertising &amp; Third-Party Content
            </h2>
            <p>
              To support free educational guides and browser-based utilities without paywalls, select informational pages may display advertisements served via Google AdSense. Advertisement units are clearly labeled and separated from editorial content. Refer to our{" "}
              <Link href="/privacy-policy" className="text-blue-600 dark:text-blue-400 hover:underline">
                Privacy Policy
              </Link>{" "}
              for details on advertising cookies and opt-out controls.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              4. Contact Regarding Corrections
            </h2>
            <p>
              If you notice any outdated technical guideline, broken link, or factual inaccuracy, please write to{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                {personalInfo.email}
              </a>{" "}
              so we can review and update the resource promptly.
            </p>
          </section>
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}

