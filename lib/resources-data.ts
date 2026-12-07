export interface EngineeringResource {
  slug: string
  title: string
  category: "Starter Kits" | "Checklists" | "AI Prompts" | "Security & SEO"
  badge: string
  filename: string
  summary: string
  highlights: string[]
  relatedToolHref?: string
  relatedToolLabel?: string
  content: string
}

export const ENGINEERING_RESOURCES: EngineeringResource[] = [
  {
    slug: "react-native-expo-production-starter",
    title: "React Native & Expo Production Starter Architecture Pack",
    category: "Starter Kits",
    badge: "RN + Expo",
    filename: "react-native-expo-starter-kit.md",
    summary:
      "Production blueprint for Expo SDK 52+ apps: dynamic app.config.ts variants, eas.json profiles, SecureStore auth gate, and Axios single-flight JWT refresh interceptor.",
    highlights: [
      "Dev / Staging / Prod bundle ID separation without store conflicts",
      "Root SplashScreen auth hydration pattern (zero login screen flash)",
      "Axios 401 refresh queue that avoids duplicate refresh storms",
    ],
    relatedToolHref: "/tools/react-native-expo-config-generator",
    relatedToolLabel: "Launch Interactive Expo Config Generator",
    content: `# React Native & Expo Production Starter Pack (By Praful Gupta)

## 1. Quick Bootstrap
\`\`\`bash
npx create-expo-app@latest my-production-app --template default@latest
cd my-production-app
npx expo install expo-dev-client expo-secure-store expo-splash-screen
npm install @tanstack/react-query zustand axios
npx expo-doctor
\`\`\`

## 2. Recommended Folder Structure
\`\`\`text
src/
├── features/        # auth, payments, profile (api.ts, hooks.ts, store.ts, screens)
├── components/      # Shared UI primitives
├── services/        # apiClient.ts + token refresh interceptor
├── storage/         # Encrypted SecureStore wrapper
└── config/          # Runtime env validation
\`\`\`

## 3. Root Auth & Splash Gate Checklist
1. Call \`SplashScreen.preventAutoHideAsync()\` at module top level.
2. Read encrypted access & refresh tokens from \`expo-secure-store\`.
3. Resolve auth state before hiding splash screen to avoid login flicker.
4. Keep \`newArchEnabled: true\` for Fabric + TurboModules 60fps performance.`,
  },
  {
    slug: "play-store-app-store-submission-checklist",
    title: "Google Play & Apple App Store Pre-Submission Checklist",
    category: "Checklists",
    badge: "Zero Rejections",
    filename: "store-release-checklist.md",
    summary:
      "Battle-tested release checklist preventing common Play Console and App Store Connect rejections (Data Safety, Account Deletion URL, PrivacyInfo.xcprivacy, R8 release checks).",
    highlights: [
      "Data Safety & Account Deletion mandatory compliance items",
      "Apple Guideline 2.1 reviewer credentials & privacy manifest checks",
      "Staged rollout & Firebase Crashlytics verification steps",
    ],
    relatedToolHref: "/tools/app-store-release-checklist-tool",
    relatedToolLabel: "Use Interactive Release Checklist Tool",
    content: `# Google Play & Apple App Store Release Checklist

## Google Play Console
- [ ] \`targetSdkVersion\` matches latest required Android API level.
- [ ] Release AAB tested locally with R8/ProGuard enabled on a physical Android device.
- [ ] Privacy Policy URL accessible over HTTPS with zero 404/redirect issues.
- [ ] Account Deletion URL & in-app Delete Account option verified (mandatory for auth apps).
- [ ] Data Safety form matches Firebase Analytics, Crashlytics, AdMob, and payment SDKs.
- [ ] Financial / Loan apps declaration & NBFC authorization letters attached (if FinTech).

## Apple App Store Connect
- [ ] \`PrivacyInfo.xcprivacy\` manifest added with required API reason codes.
- [ ] Active non-expiring demo phone/OTP or email credentials added in App Review Notes.
- [ ] Screenshots match current iPhone & iPad aspect ratios cleanly.

## Production Rollout Safety
- [ ] Start Android staged rollout at 10% -> monitor Crashlytics > 99.9% crash-free for 24h.`,
  },
  {
    slug: "fintech-mobile-security-engineering-playbook",
    title: "FinTech Mobile App Security & Payment Hardening Playbook",
    category: "Security & SEO",
    badge: "FinTech Ready",
    filename: "fintech-security-playbook.md",
    summary:
      "Essential security architecture controls for lending, UPI, and card-control mobile apps: server-verified payment state, FLAG_SECURE, Keystore/Keychain, and webhook idempotency.",
    highlights: [
      "Never trust client-side checkout callbacks for order or loan settlement",
      "Protect KYC/card screens with Android FLAG_SECURE & allowBackup=false",
      "Enforce idempotency keys & HMAC signature validation on webhooks",
    ],
    relatedToolHref: "/tools/fintech-loan-emi-calculator",
    relatedToolLabel: "Open FinTech Loan EMI Calculator",
    content: `# FinTech Mobile Security Engineering Playbook

## 1. Payment & Loan State Integrity
- Never mark an EMI payment, checkout order, or disbursement successful solely from client SDK callbacks.
- Verify payment gateway HMAC webhook signatures on the backend server using constant-time comparison.
- Persist unique idempotency keys per transaction attempt to prevent duplicate charges on flaky mobile networks.

## 2. Device & Storage Hardening
- Store JWT refresh tokens inside hardware-backed Android Keystore / iOS Keychain (\`expo-secure-store\`), never plaintext \`AsyncStorage\`.
- Apply \`WindowManager.LayoutParams.FLAG_SECURE\` on KYC, Aadhaar/PAN upload, and payment card screens.
- Set \`android:allowBackup="false"\` in \`AndroidManifest.xml\` for sensitive financial apps.

## 3. Transport & Release Safety
- Enforce HTTPS/TLS 1.2+ with certificate validation; strip verbose HTTP request logs in release builds.`,
  },
  {
    slug: "cursor-claude-mobile-nextjs-cursorrules-pack",
    title: "Curated `.cursorrules` & AI Coding Prompts Pack (RN + Next.js + Kotlin)",
    category: "AI Prompts",
    badge: "Cursor / Claude",
    filename: "engineering-cursorrules-pack.md",
    summary:
      "Ready-to-paste `.cursorrules` templates and architectural review prompts to keep AI-assisted code clean, modular, type-safe, and free of security leaks.",
    highlights: [
      "Enforces strict TypeScript, early returns & zero duplicated helpers",
      "Prevents hardcoded secrets and unsafe client-side API key bundling",
      "Includes production code-review & bug-diagnosis prompts",
    ],
    relatedToolHref: "/tools/ai-prompt-cursor-rules-builder",
    relatedToolLabel: "Customize Rules in AI Prompt Builder",
    content: `# Engineering .cursorrules & AI Prompts Pack

## Universal .cursorrules Template
\`\`\`markdown
You are a Senior Staff Mobile & Full-Stack Engineer.
1. Type Safety: Never use \`any\` unless strictly justified; type all API responses and props.
2. Modularity: Keep functions small with shallow nesting and early returns; extract shared helpers instead of duplicating blocks.
3. Security: Never place private keys or server secrets in \`NEXT_PUBLIC_*\` or mobile app bundles.
4. UI Consistency: Support dark/light mode cleanly and ensure mobile touch targets >= 44px.
5. Verification: Always run lint and production build checks after edits.
\`\`\`

## Production Bug Diagnosis Prompt
"Analyze this stack trace and component lifecycle. Identify: (1) root cause, (2) race condition or memory leak risk, (3) minimal surgical fix without breaking unrelated behavior, and (4) verification steps."`,
  },
  {
    slug: "nextjs-static-seo-adsense-launch-kit",
    title: "Next.js 15 App Router Static Export, SEO & AdSense Launch Kit",
    category: "Security & SEO",
    badge: "SEO + Web",
    filename: "nextjs-seo-adsense-launch-kit.md",
    summary:
      "Checklist and code conventions for shipping ultra-fast static Next.js sites with dynamic sitemap.xml, Schema.org JSON-LD graphs, Open Graph tags, and CLS-free AdSense.",
    highlights: [
      "Unique buildMetadata helper with canonical URLs per dynamic route",
      "Clean robots.txt + sitemap.ts excluding hash fragment (#) URLs",
      "Zero-CLS AdSense wrapper that collapses gracefully when unfilled",
    ],
    relatedToolHref: "/tools/seo-meta-opengraph-generator",
    relatedToolLabel: "Open SEO Meta & Next.js Metadata Generator",
    content: `# Next.js 15 SEO, Static Export & AdSense Launch Kit

## 1. Per-Route Metadata & Canonical Hygiene
- Give every route (\`/blog/[slug]\`, \`/tools/[slug]\`, \`/projects/[slug]\`) unique \`title\`, \`description\`, and absolute \`alternates.canonical\`.
- Include JSON-LD structured data (\`TechArticle\`, \`WebApplication\`, \`BreadcrumbList\`, \`FAQPage\`).

## 2. Sitemap & Crawling
- Keep only clean HTTP 200 URLs in \`sitemap.ts\` (never include \`#section\` hash fragments).
- Verify \`public/robots.txt\` references \`https://your-domain.com/sitemap.xml\`.

## 3. Core Web Vitals & AdSense
- Preload hero avatar/LCP image with explicit \`width\` and \`height\`.
- Collapse unfilled ad slots cleanly so empty white boxes never break dark/light layouts.`,
  },
]
