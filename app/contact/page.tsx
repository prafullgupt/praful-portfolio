import type { Metadata } from "next"
import Contact from "@/app/sections/Contact"
import SponsoredAdSection from "@/app/components/SponsoredAdSection"
import { buildPageMetadata, siteUrl } from "@/lib/MetaInfo"

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Praful Gupta — Mobile & Web Engineering Inquiries",
  description:
    "Contact Praful Gupta for React Native mobile application architecture, FinTech app engineering, Next.js full-stack web development, AI integration consulting, or engineering team leadership.",
  path: "/contact",
  keywords: ["Contact Praful Gupta", "Hire React Native Developer", "Mobile App Consultant India"],
})

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    url: `${siteUrl}/contact`,
    mainEntity: {
      "@id": `${siteUrl}/#person`,
    },
  }

  return (
    <main className="pt-16 bg-white dark:bg-gray-950 transition-colors">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <Contact />
      <SponsoredAdSection />
    </main>
  )
}
