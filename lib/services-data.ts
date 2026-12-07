export interface ServiceOffering {
  id: string
  title: string
  badge: string
  timeline: string
  description: string
  deliverables: string[]
  gradient: string
}

export const SERVICE_OFFERINGS: ServiceOffering[] = [
  {
    id: "mobile-mvp",
    title: "React Native & Native Mobile Apps (Android / iOS)",
    badge: "Most Requested",
    timeline: "4–10 Weeks",
    description:
      "End-to-end mobile apps engineered with React Native Expo, Kotlin, or Java—optimized for 60fps UI, offline recovery, and smooth Google Play & App Store approval.",
    deliverables: [
      "Clean feature-first codebase (TypeScript + Expo Router / Native)",
      "Push notifications, analytics, Crashlytics (<0.01% crash target)",
      "Full Play Console & App Store Connect submission support",
    ],
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
  },
  {
    id: "business-websites",
    title: "Business, Portfolio & E-Commerce Websites",
    badge: "Website Design & Build",
    timeline: "1–3 Weeks",
    description:
      "Fast, mobile-responsive company websites, personal portfolios, landing pages, and e-commerce storefronts built with Next.js, React, Tailwind CSS, and Cloudflare.",
    deliverables: [
      "Custom responsive UI (Dark/Light mode, mobile-first layout)",
      "Google SEO setup (sitemap.xml, Search Console, Schema.org)",
      "WhatsApp/Email lead capture forms, hosting & domain deployment",
    ],
    gradient: "from-sky-500 via-blue-600 to-indigo-600",
  },
  {
    id: "fullstack-crm-websites",
    title: "Full-Stack Web Apps, CRM & Admin Portals",
    badge: "Full-Stack Website",
    timeline: "3–8 Weeks",
    description:
      "Custom database-backed websites, role-based CRM lead portals, EdTech live-class & test platforms, and secure REST API backends (Next.js, Node.js, PHP/MySQL, Firebase).",
    deliverables: [
      "Role-based auth, admin dashboard & real-time data management",
      "Payment gateway checkout, automated emails & PDF invoices",
      "Clean API architecture with Cloudflare & SSL protection",
    ],
    gradient: "from-violet-600 via-purple-600 to-indigo-600",
  },
  {
    id: "fintech-architecture",
    title: "FinTech, Lending, KYC & Payment Gateway Systems",
    badge: "Domain Specialist",
    timeline: "3–8 Weeks",
    description:
      "Production-hardened digital loan journeys, paperless KYC flows, e-Mandate/UPI/Razorpay/Stripe integrations, and RBI-aligned client telemetry.",
    deliverables: [
      "Multi-step KYC & eligibility workflows with resilient draft state",
      "Server-verified payment callbacks & webhook idempotency",
      "Encrypted Keystore/Keychain storage & FLAG_SECURE protection",
    ],
    gradient: "from-emerald-600 via-teal-600 to-cyan-600",
  },
  {
    id: "ai-integration",
    title: "AI Vision, Voice & Smart Assistant Integrations",
    badge: "High Impact",
    timeline: "2–5 Weeks",
    description:
      "Embed multimodal camera vision scanning, structured JSON extraction, voice-enabled bilingual chat, and smart automation inside mobile or web products.",
    deliverables: [
      "Low-latency client image compression + backend AI proxy",
      "Structured schema outputs & fallback confidence guards",
      "Hindi/English voice interaction & prompt optimization",
    ],
    gradient: "from-purple-600 via-pink-600 to-rose-500",
  },
  {
    id: "nextjs-web-seo",
    title: "High-SEO Next.js Websites & Custom Web Tools",
    badge: "SEO + Performance",
    timeline: "2–6 Weeks",
    description:
      "Sub-second Next.js 15 websites with Schema.org JSON-LD graphs, dynamic blogs, interactive calculators/utilities, and Google AdSense/Analytics readiness.",
    deliverables: [
      "Core Web Vitals optimization & responsive mobile-first UI",
      "Dynamic sitemap.xml, Open Graph & rich FAQ/Article schemas",
      "Custom interactive calculators, tools & blog CMS engines",
    ],
    gradient: "from-amber-500 via-orange-600 to-red-500",
  },
]

export const VERIFIED_PROOF_METRICS = [
  {
    metric: "99.9%",
    label: "Crash-Free Production Sessions",
    detail: "Maintained via Firebase Crashlytics & MVVM architecture on live FinTech & wellness apps.",
  },
  {
    metric: "4.8 ★",
    label: "Google Play Store App Ratings",
    detail: "Shipped and scaled consumer apps including CreditMitra and Calmate AI.",
  },
  {
    metric: "35+",
    label: "Mobile & Web Products Delivered",
    detail: "Across FinTech lending, payment cards (Fiserv/Ondot), health AI, EdTech, and SaaS.",
  },
  {
    metric: "8+ Yrs",
    label: "Hands-On Engineering & Leadership",
    detail: "Senior Software Engineer & Team Leader driving architecture through store launch.",
  },
]
