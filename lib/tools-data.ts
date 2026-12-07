export interface ToolGuideSection {
  heading: string
  body: string[]
  bullets?: string[]
}

export interface ToolFaq {
  q: string
  a: string
}

export type ToolCategory =
  | "Finance & India"
  | "Mobile Engineering"
  | "AI & Productivity"
  | "Data & API"
  | "Web & SEO"
  | "Design & Accessibility"

export interface DeveloperToolMeta {
  slug: string
  name: string
  shortName: string
  category: ToolCategory
  badge: string
  tagline: string
  description: string
  keywords: string[]
  accentGradient: string
  features: string[]
  guideSections: ToolGuideSection[]
  faqs: ToolFaq[]
}

export const DEVELOPER_TOOLS: DeveloperToolMeta[] = [
  {
    slug: "in-hand-salary-tax-calculator-india",
    name: "India In-Hand Salary & Old vs New Tax Regime Calculator",
    shortName: "Salary & Tax India",
    category: "Finance & India",
    badge: "FY 2025-26 / 26-27",
    tagline: "Compare monthly in-hand take-home salary under India's New Tax Regime (₹12L 87A rebate) vs Old Tax Regime.",
    description:
      "Calculate exact monthly in-hand salary from your CTC in India. Compare New Tax Regime (₹75,000 standard deduction & Section 87A rebate up to ₹12 Lakh) against Old Tax Regime (80C, 80D, HRA) with EPF and cess breakdown.",
    keywords: [
      "in hand salary calculator India",
      "old vs new tax regime calculator",
      "CTC to in hand calculator",
      "12 lakh tax free budget calculator",
      "income tax calculator India software engineer",
    ],
    accentGradient: "from-emerald-600 via-teal-600 to-cyan-600",
    features: [
      "Calculates monthly & annual take-home salary from CTC instantly",
      "Includes New Regime ₹75,000 standard deduction & ₹12L Section 87A rebate + marginal relief",
      "Compares Old Regime with 80C, 80D, HRA/home-loan exemptions side by side",
      "Clear recommendation showing exact yearly tax savings",
    ],
    guideSections: [
      {
        heading: "How CTC Converts to Monthly In-Hand Salary in India",
        body: [
          "Cost to Company (CTC) includes employer contributions like Employer EPF and gratuity that do not arrive in your monthly bank credit. Subtracting employer PF yields Gross Salary, from which Employee EPF, Professional Tax, and TDS income tax are deducted.",
          "Under the updated New Tax Regime, salaried individuals receive a ₹75,000 standard deduction and Section 87A rebate making taxable income up to ₹12,00,000 effectively tax-free (making up to ₹12.75L gross salary zero-tax before PF deductions).",
        ],
        bullets: [
          "Always verify whether Employer PF is included inside your CTC offer letter",
          "Compare Old vs New Regime only if your combined 80C + 80D + HRA/Home Loan deductions exceed ₹4–5 Lakhs",
        ],
      },
    ],
    faqs: [
      {
        q: "Which tax regime is better for ₹12L–₹18L CTC?",
        a: "For most salaried engineers without large home-loan or HRA claims, the New Tax Regime saves significantly more tax due to lower slab rates and the ₹12L Section 87A threshold.",
      },
      {
        q: "Does this calculator store my salary details?",
        a: "No. Everything runs locally in browser memory with zero backend submission.",
      },
    ],
  },
  {
    slug: "sip-mutual-fund-wealth-calculator",
    name: "SIP, Step-Up SIP & Lumpsum Mutual Fund Wealth Calculator",
    shortName: "SIP Wealth Calculator",
    category: "Finance & India",
    badge: "Step-Up Ready",
    tagline: "Project mutual fund corpus growth with monthly SIP, annual salary step-up %, initial lumpsum, and year-by-year table.",
    description:
      "Calculate long-term compounding wealth from monthly Systematic Investment Plans (SIP), yearly step-up increments, and lumpsum investments with a clear year-by-year growth schedule.",
    keywords: [
      "SIP calculator India",
      "step up SIP calculator",
      "mutual fund compounding calculator",
      "wealth projection tool",
    ],
    accentGradient: "from-blue-600 via-cyan-600 to-emerald-500",
    features: [
      "Supports regular monthly SIP, annual Step-Up %, and initial lumpsum together",
      "Visual Invested Principal vs Wealth Gained ratio bar",
      "Complete year-by-year compounding schedule up to 40 years",
      "Quick Indian SIP presets (₹5K to ₹50K/month)",
    ],
    guideSections: [
      {
        heading: "Why Adding a 10% Annual Step-Up Multiplies Long-Term Wealth",
        body: [
          "Flat SIPs lose purchasing power as income grows. Increasing your SIP by even 10% every year after annual appraisals accelerates compounding dramatically—often nearly doubling the final 15-year corpus compared to a static monthly SIP.",
        ],
      },
    ],
    faqs: [
      {
        q: "What expected return rate should I test for equity mutual funds?",
        a: "Conservative long-term planning typically models 10%–12% annualized returns over 10+ year horizons, though real market returns fluctuate.",
      },
    ],
  },
  {
    slug: "loan-prepayment-foir-calculator",
    name: "Loan Prepayment Savings & Personal Loan Eligibility (FOIR) Calculator",
    shortName: "Prepayment & FOIR",
    category: "Finance & India",
    badge: "FinTech Suite",
    tagline: "See how extra EMI or lump-sum prepayments slash interest, or check maximum loan eligibility using lender FOIR ratios.",
    description:
      "Dual-mode FinTech utility: simulate how monthly extra payments or lump-sum prepayments shorten loan tenure, and compute personal loan eligibility based on Fixed Obligation to Income Ratio (FOIR).",
    keywords: [
      "loan prepayment calculator",
      "personal loan eligibility calculator FOIR",
      "EMI foreclosure savings",
      "NBFC FOIR formula",
    ],
    accentGradient: "from-indigo-600 via-blue-600 to-sky-500",
    features: [
      "Simulates both extra monthly EMI top-ups and one-time principal prepayments",
      "Displays exact months shaved off loan tenure and ₹ interest saved",
      "Calculates lender FOIR eligibility from net monthly salary and existing EMIs",
    ],
    guideSections: [
      {
        heading: "How Lenders Use FOIR for Instant Personal Loan Approvals",
        body: [
          "Banks and NBFCs evaluate Fixed Obligation to Income Ratio (FOIR)—typically capping total monthly EMIs (existing + new) between 45% and 55% of net take-home salary. Reducing existing credit card EMIs or small loans immediately boosts sanctioned eligibility.",
        ],
      },
    ],
    faqs: [
      {
        q: "When does loan prepayment save the most interest?",
        a: "Making extra principal prepayments during the first third of your loan tenure maximizes savings because outstanding principal—and monthly interest share—is highest early on.",
      },
    ],
  },
  {
    slug: "gst-freelance-invoice-generator",
    name: "Freelancer Rate & GST Tax Invoice Generator (PDF Ready)",
    shortName: "GST Invoice Maker",
    category: "Finance & India",
    badge: "Print / PDF",
    tagline: "Create clean CGST/SGST or IGST tax invoices in INR or USD with live totals and one-click PDF export.",
    description:
      "Interactive invoice builder for Indian freelancers, software consultants, and agencies. Configure GSTIN details, CGST+SGST or IGST rates, multi-line milestones, and print directly to PDF.",
    keywords: [
      "GST invoice generator online free",
      "freelancer invoice maker India",
      "CGST SGST IGST calculator",
      "software consultant PDF invoice",
    ],
    accentGradient: "from-amber-500 via-orange-600 to-rose-600",
    features: [
      "Supports CGST+SGST, IGST, or 0% Export / No-Tax invoices",
      "Switch cleanly between INR (₹) and USD ($) billing",
      "Dynamic line-item builder with instant subtotal, tax, and grand total",
      "One-click Print / Save as PDF clean formatted layout",
    ],
    guideSections: [
      {
        heading: "CGST+SGST vs IGST for Software & Consulting Invoices",
        body: [
          "When billing a client located inside the same Indian state as your GST registration, split GST equally into CGST and SGST (e.g., 9% + 9% = 18%). For inter-state clients, apply IGST (18%). International software/consulting exports under LUT typically qualify as zero-rated.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I save the invoice as a PDF?",
        a: "Click 'Print / Save as PDF Invoice' and select 'Save as PDF' as the destination printer in Chrome, Safari, or Edge.",
      },
    ],
  },
  {
    slug: "play-store-privacy-policy-generator",
    name: "Google Play Privacy Policy & Account Deletion Page Generator",
    shortName: "Play Privacy Gen",
    category: "Mobile Engineering",
    badge: "Play Console",
    tagline: "Generate Play Store-compliant Privacy Policy and mandatory Account Deletion HTML/Markdown pages in seconds.",
    description:
      "Generate ready-to-host HTML or Markdown Privacy Policy and Account Deletion pages tailored for Google Play Console Data Safety declarations (Firebase Analytics, Crashlytics, AdMob, Camera, Payments).",
    keywords: [
      "Google Play privacy policy generator",
      "Play Store account deletion page HTML",
      "Android app privacy policy template",
      "Data Safety form generator",
    ],
    accentGradient: "from-indigo-600 via-purple-600 to-pink-600",
    features: [
      "Generates both Privacy Policy and mandatory Account Deletion pages",
      "SDK toggles for Firebase Analytics, Crashlytics, AdMob, Camera, Location & Payments",
      "Instant Markdown and standalone HTML output with copy & file download",
    ],
    guideSections: [
      {
        heading: "Why Google Play Requires a Public Account Deletion URL",
        body: [
          "Google Play mandates that any app allowing account creation must provide both an in-app deletion path and an external web URL explaining how users can delete their account and what data is deleted or retained.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I host the downloaded HTML directly on Vercel or GitHub Pages?",
        a: "Yes. Download the .html file and place it in your site's public/ directory so Google Play reviewers can crawl it over HTTPS.",
      },
    ],
  },
  {
    slug: "json-to-typescript-kotlin-converter",
    name: "JSON to TypeScript, Zod Schema & Android Kotlin Data Class Generator",
    shortName: "JSON → TS / Kotlin",
    category: "Data & API",
    badge: "Codegen",
    tagline: "Paste any REST API JSON response to generate TypeScript interfaces, Zod schemas, or Android Kotlin data classes.",
    description:
      "Instant client-side model generator for mobile and full-stack developers. Convert nested JSON payloads into clean TypeScript interfaces, runtime Zod validators, or Gson/Kotlin data classes.",
    keywords: [
      "JSON to TypeScript generator",
      "JSON to Kotlin data class online",
      "JSON to Zod schema converter",
      "Android API model generator",
    ],
    accentGradient: "from-cyan-500 via-blue-600 to-purple-600",
    features: [
      "Recursively extracts nested objects and typed arrays",
      "Generates TypeScript interfaces, Android Kotlin @SerializedName classes, and Zod schemas",
      "100% browser-side processing — safe for internal staging API responses",
    ],
    guideSections: [
      {
        heading: "Eliminating Manual DTO Typing Bugs Across Mobile & Web",
        body: [
          "Manually transcribing deeply nested API responses into Kotlin data classes or TypeScript interfaces invites silent typo bugs. Generating models directly from real staging payloads plus pairing them with Zod schemas catches unexpected backend contract drift early.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does it handle nested objects and arrays?",
        a: "Yes. Nested objects are extracted into named interfaces/data classes and arrays infer their element type automatically.",
      },
    ],
  },
  {
    slug: "whatsapp-link-qr-generator",
    name: "WhatsApp Direct Chat Link & Scannable QR Code Generator",
    shortName: "WhatsApp Link & QR",
    category: "AI & Productivity",
    badge: "SVG QR Export",
    tagline: "Create wa.me direct chat links with custom welcome messages and download crisp vector QR codes offline.",
    description:
      "Generate click-to-chat WhatsApp URLs with pre-filled messages and instant scannable SVG QR codes for business cards, flyers, landing pages, and portfolio CTAs.",
    keywords: [
      "WhatsApp link generator",
      "WhatsApp QR code generator free",
      "wa.me link maker with message",
      "click to chat QR code SVG",
    ],
    accentGradient: "from-emerald-500 via-green-600 to-teal-600",
    features: [
      "Builds clean URL-encoded wa.me links with country code + message",
      "Pure client-side ISO/IEC 18004 QR code matrix generator with custom color",
      "One-click vector SVG download & live Test Chat button",
    ],
    guideSections: [
      {
        heading: "Using Pre-Filled WhatsApp Links to Increase Lead Conversions",
        body: [
          "Visitors hesitate when faced with blank chat boxes. Pre-filling context like 'Hi, I saw your portfolio and want to discuss a mobile app' dramatically improves inquiry completion rates across mobile landing pages and print flyers.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do QR codes generated here expire?",
        a: "Never. The QR encodes your direct wa.me URL directly with zero tracking redirects or expiry limits.",
      },
    ],
  },
  {
    slug: "ai-prompt-cursor-rules-builder",
    name: "AI Engineering Prompt & `.cursorrules` Generator",
    shortName: "AI Prompt & Rules",
    category: "AI & Productivity",
    badge: "Cursor / Claude",
    tagline: "Craft structured system prompts and `.cursorrules` files for React Native, Next.js 15, Android Kotlin, and FinTech APIs.",
    description:
      "Generate production-grade engineering prompts and project `.cursorrules` files tailored to your stack, workflow task, and code quality constraints.",
    keywords: [
      "cursorrules generator",
      "AI coding prompt builder",
      "Claude Code system prompt React Native",
      "Next.js cursor rules template",
    ],
    accentGradient: "from-purple-600 via-fuchsia-600 to-pink-600",
    features: [
      "Stack presets for React Native Expo, Next.js 15, Android Kotlin & FinTech APIs",
      "Generates ready-to-paste `.cursorrules` or task-specific review prompts",
      "Toggleable engineering guardrails (strict TypeScript, security, error handling)",
    ],
    guideSections: [
      {
        heading: "Why `.cursorrules` Prevents AI Code Drift on Real Teams",
        body: [
          "AI assistants write much cleaner code when given explicit architectural constraints upfront—such as enforcing early returns, avoiding duplicate helpers, validating env variables, and separating API clients from UI components.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where do I save the generated `.cursorrules` file?",
        a: "Save it as `.cursorrules` in the root folder of your repository so Cursor reads your architectural conventions automatically.",
      },
    ],
  },
  {
    slug: "app-store-release-checklist-tool",
    name: "Google Play & Apple App Store Release Readiness Auditor",
    shortName: "Store Release Audit",
    category: "Mobile Engineering",
    badge: "QA Checklist",
    tagline: "Interactive pre-submission release checklist with saved local progress to prevent store rejections.",
    description:
      "Audit Target SDK levels, Data Safety disclosures, Account Deletion URLs, R8/ProGuard verification, iOS PrivacyInfo.xcprivacy, and Crashlytics staged rollouts before shipping.",
    keywords: [
      "Google Play release checklist",
      "App Store submission checklist",
      "prevent Play Store rejection",
      "PrivacyInfo.xcprivacy checklist",
    ],
    accentGradient: "from-blue-600 via-indigo-600 to-purple-600",
    features: [
      "Saves your check progress locally in browser storage automatically",
      "Covers critical Google Play, Apple App Store, and security blockers",
      "Real-time readiness percentage bar and instant reset",
    ],
    guideSections: [
      {
        heading: "Stopping Avoidable Store Rejections Before Review",
        body: [
          "Most multi-day store review delays stem from missing test credentials, mismatched Data Safety disclosures, missing iOS privacy manifests, or untested ProGuard/R8 release builds.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is my checklist state saved if I refresh the page?",
        a: "Yes. Checked items persist automatically in your browser's localStorage.",
      },
    ],
  },
  {
    slug: "react-native-expo-config-generator",
    name: "React Native & Expo Config (`app.config.ts` & `eas.json`) Generator",
    shortName: "Expo Config Generator",
    category: "Mobile Engineering",
    badge: "RN & Expo",
    tagline: "Generate multi-environment app.config.ts and EAS build profiles (dev, preview, production) in seconds.",
    description:
      "Interactive generator for React Native and Expo production projects. Configure app identifiers, deep-link URL schemes, environment variants, New Architecture flags, and EAS Build profiles for Android & iOS.",
    keywords: [
      "Expo app.config.ts generator",
      "eas.json generator",
      "React Native Expo setup tool",
      "Android package name iOS bundle identifier",
      "Expo CNG config generator",
    ],
    accentGradient: "from-cyan-500 via-blue-600 to-indigo-600",
    features: [
      "Generates typed TypeScript app.config.ts with Dev / Staging / Prod suffix logic",
      "Generates matching eas.json profiles (development, preview APK, production AAB)",
      "One-click plugin selection (expo-router, expo-secure-store, notifications, camera)",
      "Includes New Architecture (newArchEnabled) and deep-link scheme config",
    ],
    guideSections: [
      {
        heading: "Why Dynamic app.config.ts Beats Static app.json in Production",
        body: [
          "Static app.json files force engineering teams to manually edit package names or icons whenever shipping QA/staging builds alongside production Google Play releases. Switching to app.config.ts lets a single APP_VARIANT environment variable isolate package IDs (.dev, .staging), app display names, and API keys cleanly.",
          "Pairing app.config.ts with eas.json profiles lets QA teams install preview APKs side-by-side with live Google Play production builds without package signature conflicts.",
        ],
        bullets: [
          "Development profile: builds expo-dev-client with internal distribution for daily coding",
          "Preview profile: outputs an installable Android APK & internal iOS build for QA",
          "Production profile: builds store-ready AAB & App Store IPA with autoIncrement versioning",
        ],
      },
    ],
    faqs: [
      {
        q: "Should new React Native & Expo projects enable newArchEnabled?",
        a: "Yes for modern SDK 52+ projects, as React Native's New Architecture (Fabric + TurboModules + JSI) improves synchronous native calls and animation consistency, provided your third-party packages support it.",
      },
      {
        q: "Can I use app.config.ts and eas.json with local npx expo prebuild?",
        a: "Yes. Running npx expo prebuild reads app.config.ts dynamically to generate native Android and iOS project files matching the active APP_VARIANT.",
      },
    ],
  },
  {
    slug: "fintech-loan-emi-calculator",
    name: "FinTech Loan EMI & Amortization Schedule Calculator",
    shortName: "Loan EMI Calculator",
    category: "Data & API",
    badge: "FinTech Utility",
    tagline: "Calculate monthly loan EMI, total interest, and full month-by-month reducing-balance repayment schedule.",
    description:
      "Interactive reducing-balance loan EMI calculator for FinTech engineers, product managers, and borrowers. Inspect exact monthly principal vs interest splits, total interest ratio, and complete amortization tables.",
    keywords: [
      "loan EMI calculator",
      "reducing balance EMI formula",
      "amortization schedule calculator",
      "FinTech repayment calculator",
      "personal loan EMI calculator India",
    ],
    accentGradient: "from-blue-600 via-indigo-600 to-violet-600",
    features: [
      "Exact reducing-balance EMI calculation down to ₹1 / decimal precision",
      "Visual Principal vs Interest percentage breakdown",
      "Complete month-by-month amortization schedule (Principal, Interest, Balance)",
      "Quick presets for personal loans (₹1L, ₹3L, ₹5L, ₹10L)",
    ],
    guideSections: [
      {
        heading: "How the Reducing-Balance EMI Formula Works in FinTech Systems",
        body: [
          "Modern digital lending platforms compute Equated Monthly Installments (EMI) using the standard reducing-balance compound formula: EMI = P × r × (1 + r)^n / ((1 + r)^n - 1), where P is principal, r is monthly interest rate (annual rate / 12 / 100), and n is tenure in months.",
          "In the early months of a loan, interest accounts for a larger share of each EMI because the outstanding principal is highest. As principal declines each month, the interest component shrinks and principal repayment accelerates.",
        ],
        bullets: [
          "Always compute monetary rounding deterministically (paise/cents integers or fixed decimal libraries) in backend ledgers",
          "Display APR, total interest payable, and sample amortization clearly in Key Fact Statements (KFS) per RBI guidelines",
          "Account for broken-period interest (first installment gap) separately when building production loan schedules",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between flat-rate and reducing-balance interest?",
        a: "Flat-rate interest charges interest on the entire original principal throughout the tenure, resulting in a much higher effective APR. Reducing-balance interest charges interest only on the remaining unpaid principal each month.",
      },
      {
        q: "Does prepayment reduce my total interest?",
        a: "Yes. Making extra principal prepayments early in the loan tenure immediately lowers the remaining balance on which future monthly interest accrues.",
      },
    ],
  },
  {
    slug: "base64-url-uuid-toolkit",
    name: "Base64, URL Encoder/Decoder & UUID v4 Generator",
    shortName: "Base64 / URL / UUID",
    category: "Data & API",
    badge: "3-in-1 Dev Utility",
    tagline: "UTF-8 safe Base64/Base64Url encoding, URL query parameter parsing, and bulk crypto UUID v4 generation.",
    description:
      "Three essential everyday developer tools in one clean interface: UTF-8 safe Base64 and Base64Url encoder/decoder, URL encoder/decoder with query string table inspector, and cryptographically random UUID v4 generator.",
    keywords: [
      "Base64 encoder decoder UTF-8",
      "Base64Url converter",
      "URL encoder decoder query parser",
      "UUID v4 generator online",
      "developer encoding tools",
    ],
    accentGradient: "from-teal-500 via-emerald-600 to-green-600",
    features: [
      "UTF-8 safe Base64 encoding/decoding (handles Hindi, emojis & Unicode cleanly)",
      "Optional RFC 4648 URL-safe Base64Url mode (for JWTs and OAuth PKCE)",
      "Automatic URL query parameter extraction table (?key=value)",
      "Cryptographically random UUID v4 generator using Web Crypto API",
    ],
    guideSections: [
      {
        heading: "Why Standard JavaScript btoa() Fails on Unicode & How UTF-8 Encoding Fixes It",
        body: [
          "JavaScript's legacy window.btoa() function throws InvalidCharacterError whenever input text contains non-Latin characters such as Hindi Devanagari text, currency symbols (₹, €), or emojis. Converting strings first through TextEncoder into UTF-8 byte arrays ensures lossless Base64 encoding across all languages.",
          "Similarly, OAuth 2.0 PKCE code challenges and JWT segments use Base64Url (+ replaced with -, / replaced with _, and trailing = padding stripped) so tokens remain safe inside URLs and HTTP headers without percent-encoding.",
        ],
        bullets: [
          "Use TextEncoder / TextDecoder for all cross-platform UTF-8 Base64 conversions",
          "Use Base64Url instead of standard Base64 whenever embedding tokens inside URL query parameters",
          "Generate request idempotency keys and correlation IDs using crypto.randomUUID()",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Base64 encryption?",
        a: "No. Base64 is strictly a reversible text-to-binary encoding format, not encryption. Never rely on Base64 to hide passwords, API secrets, or sensitive user identifiers.",
      },
      {
        q: "How random are the UUIDs generated here?",
        a: "They are generated locally using your browser's Web Crypto API (crypto.randomUUID), producing standard RFC 4122 version 4 UUIDs with 122 bits of cryptographic randomness.",
      },
    ],
  },
  {
    slug: "json-formatter-validator",
    name: "JSON Formatter, Validator & Minifier",
    shortName: "JSON Formatter",
    category: "Data & API",
    badge: "Zero-Upload Privacy",
    tagline: "Validate, pretty-print, sort keys, and minify REST API JSON payloads locally in your browser.",
    description:
      "Inspect API responses, validate syntax with exact error diagnostics, recursively sort object keys for clean git diffs, and minify payloads for production HTTP testing—100% client-side with zero server transmission.",
    keywords: [
      "JSON formatter",
      "JSON validator online",
      "JSON minifier",
      "REST API payload debugger",
      "sort JSON keys",
    ],
    accentGradient: "from-blue-600 via-indigo-600 to-cyan-500",
    features: [
      "Instant syntax validation with clear parse diagnostics",
      "Configurable 2-space, 4-space indentation & minification",
      "Recursive alphabetical key sorting for clean diff comparisons",
      "Payload byte-size metrics for mobile bandwidth optimization",
    ],
    guideSections: [
      {
        heading: "Why Client-Side JSON Validation Matters in Mobile & FinTech Engineering",
        body: [
          "During mobile and full-stack API integration, pasting staging payloads containing bearer headers, KYC fields, or feature flags into arbitrary remote web tools creates unnecessary data exposure risk. Running JSON parsing strictly inside the browser ensures zero network calls ever leave your machine.",
          "Beyond readability, comparing JSON payloads across API versions often fails because object properties arrive in arbitrary serialization order. Recursive key sorting normalizes nested objects so diffing two responses highlights genuine schema or value changes immediately.",
        ],
        bullets: [
          "Verify nested REST and FinTech payloads before writing TypeScript or Kotlin data models",
          "Check minified byte footprint to optimize mobile cellular transfer sizes",
          "Spot trailing commas, single-quoted keys, or unescaped line breaks instantly",
        ],
      },
      {
        heading: "Best Practices for Mobile API Payloads",
        body: [
          "In React Native and Android production apps, overly deep JSON trees increase deserialization time on mid-range devices. Keep response shapes flat, paginate list endpoints, and avoid transmitting unused metadata fields.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does this JSON formatter send my payload to a server?",
        a: "No. All parsing, formatting, key sorting, and minification execute synchronously inside your browser using JavaScript's native JSON engine.",
      },
      {
        q: "Why does JSON reject trailing commas or comments?",
        a: "Strict RFC 8259 JSON forbids trailing commas, single quotes, and comments. Those extensions belong to JSON5/JSONC config files, not standard HTTP API payloads.",
      },
    ],
  },
  {
    slug: "jwt-decoder-inspector",
    name: "JWT Token Decoder & Claims Inspector",
    shortName: "JWT Decoder",
    category: "Data & API",
    badge: "Security Tool",
    tagline: "Decode JSON Web Token headers, claims, and expiration timestamps safely inside your browser.",
    description:
      "Inspect Base64Url-encoded JWT headers and claims, evaluate token expiration (exp/nbf/iat) against your current clock, and audit authentication payloads during mobile and API debugging.",
    keywords: [
      "JWT decoder",
      "JSON Web Token inspector",
      "JWT expiration checker",
      "Base64Url decoder",
      "API authentication debugging",
    ],
    accentGradient: "from-emerald-500 via-teal-600 to-cyan-600",
    features: [
      "Splits and decodes Header, Payload, and Signature segments automatically",
      "Evaluates exp and iat claims into readable UTC timestamps",
      "Real-time expired vs active token status badge",
      "Runs 100% offline in memory — never logs or transmits tokens",
    ],
    guideSections: [
      {
        heading: "Understanding JWT Structure & Security Boundaries",
        body: [
          "A JSON Web Token consists of three Base64Url-encoded segments separated by dots: Header.Payload.Signature. Standard JWS tokens are cryptographically signed, not encrypted—anyone holding a token can decode its header and payload claims without possessing the signing secret.",
          "Because payload claims are readable client-side, never store sensitive secrets such as passwords, bank details, or private keys inside JWT claims. Keep tokens minimal (subject ID, role scopes, issuer, and short expiration windows).",
        ],
        bullets: [
          "Header (alg, typ): specifies signing algorithm such as HS256 or RS256",
          "Payload (sub, iss, aud, exp, iat): carries identity claims and lifetime limits",
          "Signature: verifies cryptographic integrity on your backend server",
        ],
      },
      {
        heading: "Production Token Storage Tips for React Native & Next.js",
        body: [
          "On React Native mobile apps, persist refresh tokens exclusively inside hardware-backed secure storage (Android Keystore / iOS Keychain) rather than plaintext AsyncStorage. On web apps, prefer HttpOnly, Secure, SameSite cookies over localStorage to mitigate XSS risks.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does decoding a JWT verify its cryptographic signature?",
        a: "No. Signature verification requires the issuer's private/HMAC secret or public JWKS key and should always be performed on a trusted backend before authorizing requests.",
      },
      {
        q: "Is it safe to paste staging or test tokens here?",
        a: "Yes. Decoding uses pure browser Base64Url decoding with zero analytics logging or network calls for token contents.",
      },
    ],
  },
  {
    slug: "dp-px-responsive-unit-converter",
    name: "Android DP / SP / PX & React Native Unit Converter",
    shortName: "Mobile DP/PX Converter",
    category: "Mobile Engineering",
    badge: "Android & RN",
    tagline: "Convert dp, sp, pt, rem, and physical pixels across mdpi, hdpi, xhdpi, xxhdpi, and xxxhdpi densities.",
    description:
      "Essential calculator for Android Kotlin/Java and React Native developers translating Figma pixel specs into density-independent pixels (dp), scalable pixels (sp), iOS points (pt), and Tailwind rem units.",
    keywords: [
      "dp to px converter",
      "px to dp calculator",
      "Android screen density converter",
      "React Native PixelRatio",
      "xxhdpi xxxhdpi converter",
    ],
    accentGradient: "from-purple-600 via-indigo-600 to-blue-600",
    features: [
      "Instant bidirectional conversion across mdpi (1x) through xxxhdpi (4x)",
      "Includes React Native PixelRatio & iOS @1x/@2x/@3x equivalents",
      "Includes web CSS px to rem (16px root) reference scale",
      "One-click Android & Material Design preset dimensions",
    ],
    guideSections: [
      {
        heading: "How Density-Independent Pixels (dp) Work Across Mobile Platforms",
        body: [
          "Figma handoffs frequently express measurements in raw pixels based on a 1x (360dp–390dp width) or 2x/3x artboard. Directly hardcoding raw pixels breaks layouts across Android's diverse screen buckets (mdpi 160dpi up to xxxhdpi 640dpi).",
          "In Android, 1dp equals 1 physical pixel on a 160dpi baseline screen (mdpi, 1x scale). React Native uses logical density-independent points identical in concept to Android dp and iOS pt, multiplying them automatically by PixelRatio.get() at render time.",
        ],
        bullets: [
          "mdpi (1x / 160dpi): px = dp × 1.0",
          "hdpi (1.5x / 240dpi): px = dp × 1.5",
          "xhdpi (2x / 320dpi): px = dp × 2.0",
          "xxhdpi (3x / 480dpi): px = dp × 3.0 (common modern Android flagship baseline)",
          "xxxhdpi (4x / 640dpi): px = dp × 4.0",
        ],
      },
      {
        heading: "When to Use dp vs sp in Android & React Native",
        body: [
          "Always use dp for layout spacing, touch targets (minimum 48dp × 48dp per accessibility guidelines), icons, and card dimensions. Use sp (or React Native's default allowFontScaling) for typography so users with larger OS font accessibility preferences retain readable text.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I convert a 3x iPhone or Figma mockup measurement to React Native units?",
        a: "Divide the 3x pixel measurement by 3 to obtain logical points/dp. For example, a 48px button height on a 3x canvas corresponds to 16pt/dp, while a 144px height corresponds to 48dp.",
      },
      {
        q: "What minimum touch target size does Google Play / Material Design recommend?",
        a: "Material Design and WCAG mobile accessibility guidelines recommend at least 48dp × 48dp for interactive buttons and icons.",
      },
    ],
  },
  {
    slug: "seo-meta-opengraph-generator",
    name: "SEO Meta Tag, Open Graph & Next.js Metadata Generator",
    shortName: "SEO Meta Generator",
    category: "Web & SEO",
    badge: "Next.js Ready",
    tagline: "Preview Google SERP snippets and generate production HTML meta tags plus Next.js App Router Metadata objects.",
    description:
      "Design search-optimized page titles and descriptions with real-time character length indicators, live Google search result preview, Open Graph tags, Twitter cards, and copyable Next.js Metadata code.",
    keywords: [
      "SEO meta tag generator",
      "Next.js Metadata generator",
      "Open Graph generator",
      "Google SERP preview tool",
      "canonical tag generator",
    ],
    accentGradient: "from-amber-500 via-orange-600 to-rose-500",
    features: [
      "Live Google desktop search snippet preview with character budget gauges",
      "Simultaneous output for standard HTML <meta> tags and Next.js Metadata TypeScript",
      "Built-in Open Graph (og:*) and Twitter/X summary_large_image tags",
      "One-click code copy for immediate App Router integration",
    ],
    guideSections: [
      {
        heading: "Crafting High-CTR Titles and Meta Descriptions",
        body: [
          "Search engines typically display the first 50–60 characters of a page title (~580px width) and 145–160 characters of the meta description before truncating with an ellipsis. Placing primary topic clarity up front prevents truncation from cutting off your core message.",
          "When building static or dynamic sites in Next.js App Router, exporting a typed Metadata object per route ensures unique canonical URLs, accurate Open Graph thumbnails for WhatsApp/LinkedIn sharing, and zero duplicate-title warnings in Google Search Console.",
        ],
        bullets: [
          "Keep titles concise, descriptive, and unique per route (50–60 characters ideal)",
          "Write action-oriented meta descriptions that summarize concrete user value (140–160 characters)",
          "Always specify an absolute HTTPS canonical URL and 1200×630 Open Graph image",
        ],
      },
    ],
    faqs: [
      {
        q: "Should every route have its own canonical URL?",
        a: "Yes. Every indexable page should declare a self-referencing canonical URL so search engines consolidate ranking signals cleanly without treating query parameters or trailing slashes as duplicate pages.",
      },
      {
        q: "What image size works best for Open Graph social sharing?",
        a: "1200 × 630 pixels (1.91:1 aspect ratio) is the standard dimension supported cleanly across LinkedIn, X/Twitter, Facebook, Slack, and WhatsApp previews.",
      },
    ],
  },
  {
    slug: "regex-tester-cheat-sheet",
    name: "Live JavaScript Regex Tester & Pattern Library",
    shortName: "Regex Tester",
    category: "Data & API",
    badge: "Interactive Matcher",
    tagline: "Test regular expressions in real time with highlighted matches, capture groups, flags, and common validation presets.",
    description:
      "Validate and debug JavaScript regular expressions interactively with color-highlighted matches, capture group inspection, flag toggles (g, i, m, s), and one-click presets for emails, Indian phone numbers, URLs, and SemVer.",
    keywords: [
      "regex tester online",
      "JavaScript regular expression debugger",
      "regex pattern library",
      "capture group tester",
      "form validation regex",
    ],
    accentGradient: "from-cyan-500 via-blue-600 to-indigo-600",
    features: [
      "Real-time inline match highlighting across multi-line test text",
      "Detailed capture group and match index breakdown table",
      "Toggleable g, i, m, and s flags with invalid-syntax protection",
      "Built-in presets for Email, +91 Phone, HTTPS URL, and SemVer",
    ],
    guideSections: [
      {
        heading: "Writing Maintainable Regular Expressions Without Catastrophic Backtracking",
        body: [
          "Regular expressions are indispensable for client-side input validation, log parsing, and URL routing, yet poorly structured nested quantifiers like (a+)+ can trigger ReDoS (Regular Expression Denial of Service) on malformed inputs.",
          "Prefer explicit character classes, anchored boundaries (^ and $ when validating full fields), and test edge cases including whitespace, Unicode characters, and empty strings before shipping.",
        ],
        bullets: [
          "Always anchor full-field form validators with ^ and $",
          "Use non-capturing groups (?:...) when you only need grouping without extracting matches",
          "Remember that JS global flag (g) mutates lastIndex across repeated .test() calls",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does regex.test() alternate true/false when using the 'g' flag?",
        a: "In JavaScript, RegExp instances with the global (g) flag track a stateful lastIndex cursor after each match. Reset lastIndex = 0 or omit the global flag for single boolean validations.",
      },
      {
        q: "Are these presets production safe?",
        a: "They cover standard engineering formats cleanly, though critical checks (such as email delivery or phone OTP verification) should always be verified via server-side validation and confirmation flows.",
      },
    ],
  },
  {
    slug: "wcag-color-contrast-tailwind-checker",
    name: "WCAG Color Contrast & UI Accessibility Calculator",
    shortName: "Contrast Checker",
    category: "Design & Accessibility",
    badge: "WCAG 2.1 AA/AAA",
    tagline: "Calculate exact luminance contrast ratios between foreground text and backgrounds for AA/AAA UI accessibility.",
    description:
      "Verify text and UI component accessibility against WCAG 2.1 Level AA and AAA thresholds with live sample cards, foreground/background swap, hex color pickers, and quick dark/light preset pairs.",
    keywords: [
      "WCAG color contrast checker",
      "accessibility contrast ratio calculator",
      "WCAG AA AAA contrast",
      "UI color accessibility tool",
      "Tailwind dark mode contrast",
    ],
    accentGradient: "from-pink-500 via-rose-600 to-purple-600",
    features: [
      "Exact WCAG 2.1 relative luminance and contrast ratio formula (up to 21:1)",
      "Pass/Fail badges for AA Normal (4.5:1), AA Large (3:1), AAA Normal (7:1), and AAA Large (4.5:1)",
      "One-click color swap and live UI card readability preview",
      "Curated light-mode and dark-mode developer palette presets",
    ],
    guideSections: [
      {
        heading: "Why Color Contrast Directly Impacts UX, Accessibility, and SEO",
        body: [
          "Low-contrast gray text over light cards or muted labels over dark gradients frequently look sleek on calibrated studio monitors yet become unreadable outdoors on mobile screens or for users with low vision and color deficiency.",
          "Google Lighthouse Accessibility audits explicitly flag text elements falling below WCAG 2.1 AA ratios (4.5:1 for body text under 18pt/24px, or 3:1 for large bold headings >= 18.66px). Checking foreground-to-background pairs during component development avoids costly design revisions later.",
        ],
        bullets: [
          "Body text (< 18pt normal / < 14pt bold): minimum 4.5:1 for AA, 7.0:1 for AAA",
          "Large text (>= 18pt normal / >= 14pt bold): minimum 3.0:1 for AA, 4.5:1 for AAA",
          "Interactive icons, borders, and focus rings: minimum 3.0:1 against adjacent surface",
        ],
      },
    ],
    faqs: [
      {
        q: "How is WCAG contrast ratio calculated?",
        a: "Each sRGB channel is linearized to relative luminance L (from 0 black to 1 white), and contrast is computed as (L_lighter + 0.05) / (L_darker + 0.05), yielding values from 1:1 to 21:1.",
      },
      {
        q: "What counts as Large Text under WCAG 2.1?",
        a: "Text that is at least 18pt (24px) regular weight or at least 14pt (18.66px) bold weight (font-weight >= 700).",
      },
    ],
  },
]

export function getToolBySlug(slug: string): DeveloperToolMeta | undefined {
  return DEVELOPER_TOOLS.find((tool) => tool.slug === slug)
}

export function getToolCategories(): ToolCategory[] {
  return [
    "Finance & India",
    "Mobile Engineering",
    "AI & Productivity",
    "Data & API",
    "Web & SEO",
    "Design & Accessibility",
  ]
}
