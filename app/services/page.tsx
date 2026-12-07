import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from "lucide-react"
import { SERVICE_OFFERINGS, VERIFIED_PROOF_METRICS } from "@/lib/services-data"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"
import ProjectEstimator from "@/app/components/ProjectEstimator"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"

export const metadata: Metadata = buildPageMetadata({
  title: "Hire Praful Gupta — Mobile App, Website, FinTech & AI Services",
  description:
    "Partner with Senior Software Engineer Praful Gupta for Business & E-Commerce Websites, Full-Stack Web Apps & CRMs, React Native mobile MVPs, FinTech KYC & payment engineering, and AI Vision/Chatbot integration—with an interactive Project Cost & Timeline Estimator.",
  path: "/services",
  keywords: [
    "website developer India",
    "Next.js website development service",
    "hire React Native developer India",
    "FinTech mobile app consultant",
    "website and mobile app cost estimator India",
  ],
})

export default function ServicesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    provider: {
      "@type": "Person",
      name: "Praful Gupta",
      url: `${siteUrl}/about`,
    },
    serviceType: "Mobile & Full-Stack Software Engineering Consulting",
    areaServed: "Worldwide",
    url: `${siteUrl}/services`,
  }

  return (
    <main className="pt-24 bg-white dark:bg-gray-900 min-h-screen transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-14">
        <header className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/70 border border-blue-200 dark:border-blue-800/60 text-blue-600 dark:text-blue-400 text-xs font-bold mb-4">
            <Sparkles size={14} />
            <span>Consulting, MVP Delivery &amp; Leadership</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            Engineering Services &amp;{" "}
            <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Scope Estimator
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Work directly with an 8+ year Senior Software Engineer &amp; Team Leader who ships Mobile Apps, Business &amp; E-Commerce Websites, Full-Stack CRM Web Portals, FinTech lending systems, and AI products.
          </p>
        </header>

        {/* Verified Production Metrics */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {VERIFIED_PROOF_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-800/50 p-5"
            >
              <p className="text-3xl font-black bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
                {item.metric}
              </p>
              <p className="text-sm font-extrabold text-slate-900 dark:text-white mt-1">
                {item.label}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </section>

        {/* 4 Service Tracks */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICE_OFFERINGS.map((service) => (
            <article
              key={service.id}
              className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/60 overflow-hidden shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className={`p-5 sm:p-6 bg-slate-900 bg-gradient-to-br ${service.gradient} text-white`}>
                  <div className="flex items-center justify-between gap-2 text-xs font-bold mb-2.5">
                    <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                      {service.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-black/25 border border-white/20">
                      Typical: {service.timeline}
                    </span>
                  </div>
                  <h2 className="text-xl font-extrabold leading-snug">{service.title}</h2>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2">
                    {service.deliverables.map((del, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300"
                      >
                        <CheckCircle2 size={15} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between">
                <Link
                  href="/projects"
                  className="text-xs font-bold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 inline-flex items-center gap-1"
                >
                  <Layers size={13} /> See Live Examples
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>Discuss Scope</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </section>

        {/* Interactive Project Estimator */}
        <section id="estimator" className="scroll-mt-24">
          <ProjectEstimator />
        </section>

        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <ShieldCheck size={22} className="text-emerald-500 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                Looking for Full-Time Engineering Leadership?
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-0.5">
                Download my Executive CV or inspect detailed case studies for Samcint Solutions (CreditMitra) and Harshit Infosolutions.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="/resume/Praful_Gupta_Resume.pdf"
              download
              className="px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs sm:text-sm font-bold"
            >
              Download Resume
            </a>
            <Link
              href="/resources"
              className="px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold"
            >
              Free Starter Kits
            </Link>
          </div>
        </div>
      </div>
      <SponsoredAdSection />
    </main>
  )
}
