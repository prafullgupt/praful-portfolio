import type { Metadata } from "next"
import Link from "next/link"
import { ShieldCheck } from "lucide-react"
import { personalInfo } from "@/lib/data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Praful Gupta Portfolio (praful-gupta-portfolio.vercel.app), covering cookies, Google AdSense advertising, analytics, contact inquiries, and user privacy rights.",
  path: "/privacy-policy",
  keywords: ["Privacy Policy", "Google AdSense Cookies", "Praful Gupta Portfolio"],
})

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/70 border border-emerald-200 dark:border-emerald-800/60 text-emerald-700 dark:text-emerald-400 text-xs font-bold mb-4">
            <ShieldCheck size={14} />
            <span>Legal &amp; Data Protection</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-3">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Last Updated: December 6, 2026 • Effective for {siteUrl}
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              1. Overview &amp; Scope
            </h2>
            <p>
              Welcome to <strong>{personalInfo.name}&apos;s Official Portfolio, Engineering Blog &amp; Developer Tools Suite</strong> ({siteUrl}). Protecting visitor privacy is a priority. This Privacy Policy explains what information may be collected when you browse articles, use interactive browser-based tools, or send a message through our contact form, and how third-party services such as Google AdSense and analytics operate on this website.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2. Information You Voluntarily Provide
            </h2>
            <p>
              When you submit an inquiry via the <Link href="/contact" className="text-blue-600 dark:text-blue-400 hover:underline">Contact Page</Link>, we collect only the details you choose to provide—such as your name, email address, subject, and message—to respond to your project or collaboration request. Inquiries are transmitted using EmailJS or your default email client and are never sold, rented, or distributed to marketing brokers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              3. Client-Side Developer Tools Data Handling
            </h2>
            <p>
              All interactive tools hosted under <Link href="/tools" className="text-blue-600 dark:text-blue-400 hover:underline">/tools</Link> (including the JSON Formatter, JWT Decoder, DP/PX Converter, SEO Meta Generator, Regex Tester, and Color Contrast Checker) execute 100% locally inside your web browser. Inputs, payloads, and tokens pasted into those utilities are never transmitted to or stored on our servers.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              4. Google AdSense &amp; Third-Party Advertising Cookies
            </h2>
            <p>
              This website uses <strong>Google AdSense</strong> to display relevant advertisements on informational pages. Google, as a third-party vendor, uses cookies (including the DoubleClick DART cookie) to serve ads based on a visitor&apos;s prior visits to this website or other websites across the internet.
            </p>
            <ul className="list-disc pl-6 space-y-2 text-sm">
              <li>
                Third-party vendors, including Google, use cookies to serve ads based on a user&apos;s previous visits to this website or other websites.
              </li>
              <li>
                Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.
              </li>
              <li>
                You may opt out of personalized advertising by visiting{" "}
                <a
                  href="https://www.google.com/settings/ads"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Google Ads Settings
                </a>
                .
              </li>
              <li>
                Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting{" "}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  aboutads.info/choices
                </a>
                .
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              5. Analytics, Log Files &amp; Local Preferences
            </h2>
            <p>
              We utilize Vercel Analytics, Vercel Speed Insights, and Firebase Analytics to measure aggregate page traffic, Core Web Vitals, and site performance. Browser <code>localStorage</code> is used solely to remember your Dark/Light theme preference. You can disable cookies or clear browser storage anytime through your browser settings.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              6. Your Privacy Rights (GDPR, CCPA &amp; DPDP Act)
            </h2>
            <p>
              Depending on your jurisdiction, you have the right to request access to, correction of, or deletion of personal contact messages you have sent us, as well as the right to opt out of personalized advertising cookies. To exercise any data request, contact{" "}
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-blue-600 dark:text-blue-400 hover:underline font-semibold"
              >
                {personalInfo.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              7. Children&apos;s Information &amp; Policy Updates
            </h2>
            <p>
              This technical portfolio and engineering resource does not knowingly collect personal information from children under 13 years of age. We may update this Privacy Policy periodically as new features or regulatory guidelines evolve; changes take effect upon publication on this page.
            </p>
          </section>
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}

