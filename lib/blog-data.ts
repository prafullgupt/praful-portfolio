export interface BlogSection {
  id: string
  heading: string
  paragraphs: string[]
  bullets?: string[]
  code?: {
    language: string
    filename?: string
    snippet: string
  }
  callout?: {
    type: "tip" | "warning" | "note"
    title: string
    text: string
  }
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  category:
    | "React Native"
    | "AI Engineering"
    | "Android Architecture"
    | "Next.js & Web"
    | "Release & DevOps"
    | "Security & FinTech"
  publishedAt: string
  updatedAt: string
  readingTime: string
  featured?: boolean
  gradient: string
  tags: string[]
  keyTakeaways: string[]
  sections: BlogSection[]
  faqs: { q: string; a: string }[]
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "react-native-60fps-performance-optimization-guide",
    title:
      "Achieving Consistent 60fps in React Native Production Apps: Bridge Elimination, Reanimated 3 & Memory Lifecycles",
    excerpt:
      "A practical engineering playbook from shipping live FinTech and wellness apps on Google Play—covering UI-thread animations, FlatList virtualization, Hermes startup tuning, and memory hygiene.",
    category: "React Native",
    publishedAt: "2026-10-18",
    updatedAt: "2026-11-12",
    readingTime: "9 min read",
    featured: true,
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
    tags: ["React Native", "Performance", "Reanimated 3", "Mobile Architecture", "Android"],
    keyTakeaways: [
      "Keep heavy gesture math and layout transitions on the native UI thread with Reanimated worklets instead of JS-thread Animated listeners.",
      "Eliminate unnecessary FlatList re-renders with stable item references, memoized row components, and deterministic getItemLayout dimensions.",
      "Measure startup latency (TTID) and frame drops on mid-range Android hardware, not only flagship simulators.",
      "Audit image decode sizes and background timers so memory pressure never triggers OS kills on 4GB RAM devices.",
    ],
    sections: [
      {
        id: "why-frame-drops-happen",
        heading: "1. Why Frame Drops Happen in Real-World React Native Apps",
        paragraphs: [
          "Most React Native performance regressions do not appear on an M-series Mac simulator or a flagship phone during a quick smoke test. They surface on mid-range Android devices when a user scrolls a recipe feed, fills a multi-step loan onboarding form, or switches tabs while an analytics batch or network response resolves on the JavaScript thread.",
          "Every frame at 60Hz has a strict 16.67ms rendering budget. Whenever JavaScript state reconciliation, synchronous JSON parsing, or unoptimized bridge serialization steals more than 16ms during an active scroll or gesture, the native UI thread misses vsync and users perceive micro-stutter.",
          "Across production products like CreditMitra, KetoBalanced, YogaRise, and Calmate AI, moving critical animation loops off the JS thread and stabilizing state boundaries resolved over 90% of user-reported sluggishness.",
        ],
        bullets: [
          "JS thread saturation during rapid text filtering, heavy Redux selectors, or base64 image encoding",
          "Large un-virtualized lists or inline arrow callbacks triggering cascading child re-renders",
          "Decoding oversized 4000×3000 photos inside small 120×120 list thumbnails",
        ],
      },
      {
        id: "ui-thread-animations",
        heading: "2. Moving Animations to the UI Thread with Reanimated Worklets",
        paragraphs: [
          "Legacy React Native Animated supports useNativeDriver for transform and opacity, but fails whenever animations require dynamic layout interpolation, gesture velocity tracking, or synchronous scroll-linked progress. Reanimated 3 runs worklet functions directly inside a secondary JS runtime attached to the UI thread, bypassing JS-to-Native serialization completely.",
          "Even when a network fetch or heavy Redux update temporarily pauses the main React JS thread, a worklet-driven progress ring or bottom sheet continues gliding at a locked 60–120fps.",
        ],
        code: {
          language: "tsx",
          filename: "FastingProgressRing.tsx",
          snippet: `import {
  useSharedValue,
  withTiming,
  Easing,
} from 'react-native-reanimated';

export function useMetabolicProgress(targetPercent: number) {
  const progress = useSharedValue(0);

  // Executes on the native UI thread without JS bridge congestion
  const animateToTarget = () => {
    progress.value = withTiming(targetPercent, {
      duration: 650,
      easing: Easing.out(Easing.cubic),
    });
  };

  return { progress, animateToTarget };
}`,
        },
        callout: {
          type: "tip",
          title: "Avoid Calling JS State Setters Inside Scroll Handlers",
          text: "Updating React useState on every onScroll pixel offset forces a full component reconciliation pass 60 times per second. Store continuous scroll coordinates inside useSharedValue and only trigger JS state once a discrete threshold is crossed.",
        },
      },
      {
        id: "list-virtualization",
        heading: "3. Bulletproofing Long Feeds: FlatList & FlashList Discipline",
        paragraphs: [
          "Recipe libraries, EMI repayment schedules, and workout catalogs frequently render hundreds of cards containing thumbnails, badges, and interactive toggles. Poor list configuration causes blank white cells during fast flings.",
          "Standardize list items with React.memo, stabilize callbacks with useCallback, and provide explicit height metrics wherever card heights are predictable. Replacing complex FlatLists with FlashList on dense grids further reduces cell recycling overhead by reusing native view containers rather than tearing down and re-inflating views.",
        ],
        code: {
          language: "tsx",
          filename: "OptimizedMealList.tsx",
          snippet: `const ITEM_HEIGHT = 96;

export const MealLogList = ({ meals, onSelect }: Props) => {
  const renderItem = useCallback(
    ({ item }: { item: MealEntry }) => (
      <MemoizedMealRow item={item} onSelect={onSelect} />
    ),
    [onSelect]
  );

  return (
    <FlatList
      data={meals}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      getItemLayout={(_, index) => ({
        length: ITEM_HEIGHT,
        offset: ITEM_HEIGHT * index,
        index,
      })}
      windowSize={7}
      maxToRenderPerBatch={8}
      removeClippedSubviews
    />
  );
};`,
        },
      },
      {
        id: "memory-and-cold-start",
        heading: "4. Memory Discipline, Image Sizing, and Cold-Start Hygiene",
        paragraphs: [
          "Android's low-memory killer (LMK) aggressively terminates background apps or camera activities that spike heap allocations above device limits. Unbounded image caching and orphaned event listeners are the most common culprits.",
          "Enforce explicit width/height request hints on remote CDN images, switch startup bundle imports to inline requires or lazy-loaded screens for secondary modals, and verify every subscription (AppState, NetInfo, Firebase listeners) cleans up inside useEffect return hooks.",
        ],
        bullets: [
          "Enable Hermes bytecode compilation in release builds to shrink startup parse time and memory footprint",
          "Defer non-critical SDK initialization (secondary analytics, remote config refreshes) until after the first interactive frame",
          "Use Android Studio Profiler & Perfetto traces in Release mode—never trust Debug-mode timings",
        ],
      },
    ],
    faqs: [
      {
        q: "Should I upgrade existing React Native apps to the New Architecture (Fabric & TurboModules)?",
        a: "Yes for active long-term apps once your native dependencies support Fabric/TurboModules. Synchronous JSI calls eliminate async bridge marshaling bottlenecks, especially for media, storage, and custom native components.",
      },
      {
        q: "How do I accurately measure React Native performance before a Play Store release?",
        a: "Always build a release APK/AAB (not Metro dev mode), test on a mid-range physical Android device with 4GB RAM, and profile JS/UI frame timing with Perfetto and Firebase Performance Monitoring.",
      },
    ],
  },
  {
    slug: "multimodal-ai-vision-calorie-scanner-react-native",
    title:
      "Architecting Real-Time AI Vision Features in Mobile Apps: Lessons from Building Calmate AI & FastMate AI",
    excerpt:
      "How to build fast, reliable multimodal AI pipelines in mobile apps—covering client-side image compression, structured JSON outputs, confidence fallbacks, latency masking, and API cost guardrails.",
    category: "AI Engineering",
    publishedAt: "2026-10-25",
    updatedAt: "2026-11-14",
    readingTime: "10 min read",
    featured: true,
    gradient: "from-purple-600 via-indigo-600 to-blue-600",
    tags: ["AI Vision", "Multimodal AI", "React Native", "LLM Architecture", "Product Engineering"],
    keyTakeaways: [
      "Resize and compress meal photos to 1024px–1280px JPEG client-side before upload to cut upload latency by 70%+ without degrading vision accuracy.",
      "Always enforce strict JSON schema responses and deterministic client validation—never trust raw conversational LLM prose for numeric calculations.",
      "Never embed provider API keys in mobile bundles; route requests through an authenticated backend proxy with rate limits and caching.",
      "Design UX around uncertainty: let users edit detected ingredients and portion multipliers in one tap.",
    ],
    sections: [
      {
        id: "camera-to-inference-challenge",
        heading: "1. The Mobile AI Latency & Reliability Challenge",
        paragraphs: [
          "Integrating multimodal vision models into a consumer mobile app looks deceptively simple in a prototype: take a photo, call an API, display calories. In real-world production across thousands of daily users on variable 4G cellular connections, raw 12-megapixel camera photos routinely take 5–8 seconds just to upload before inference even begins.",
          "When we engineered Calmate AI and FastMate AI, our primary engineering objective was making AI feel immediate, predictable, and transparently editable—even on slower mobile networks.",
        ],
      },
      {
        id: "client-image-pipeline",
        heading: "2. Optimizing Image Payloads Before Upload",
        paragraphs: [
          "Modern smartphone cameras capture 3000×4000+ images exceeding 4–8MB. Vision language models internally tile or downscale images anyway, so transmitting multi-megabyte originals wastes user cellular data and dramatically spikes time-to-first-token.",
          "Downscaling images client-side to a maximum dimension of 1024px–1280px at 80% JPEG quality reduces payload sizes from ~5MB down to ~180–260KB while preserving food textures, bowls, and portion clues cleanly.",
        ],
        code: {
          language: "ts",
          filename: "prepareVisionPayload.ts",
          snippet: `export interface CompressedMealImage {
  uri: string;
  width: number;
  height: number;
  estimatedKb: number;
}

export async function prepareMealImageForAI(
  rawPhotoUri: string,
  manipulator: ImageManipulatorFn
): Promise<CompressedMealImage> {
  // Normalize orientation & cap longest edge to 1024px
  const result = await manipulator(
    rawPhotoUri,
    [{ resize: { width: 1024 } }],
    { compress: 0.8, format: 'jpeg' }
  );

  return {
    uri: result.uri,
    width: result.width,
    height: result.height,
    estimatedKb: Math.round((result.fileSize ?? 220_000) / 1024),
  };
}`,
        },
      },
      {
        id: "structured-outputs-and-validation",
        heading: "3. Structured Schemas & Defensive Parsing",
        paragraphs: [
          "Nutrition trackers require trustworthy numbers for calories, protein, carbohydrates, and fats. Parsing free-form markdown paragraphs from an LLM inevitably breaks on edge cases (for instance when a user snaps a blurry photo or a non-food object).",
          "Enforce strict JSON-schema structured outputs on your backend gateway and validate the payload with Zod or TypeScript guards before persisting to local databases. Include a clear confidence score and a non_food boolean flag so the UI handles unreadable captures gracefully instead of crashing.",
        ],
        callout: {
          type: "warning",
          title: "Never Ship Provider API Keys Inside APK / IPA Bundles",
          text: "Any secret compiled into JavaScript bundles or BuildConfig strings can be extracted within minutes using apktool or strings. Always terminate AI provider calls at an authenticated Node.js / Edge API proxy where you can enforce Firebase Auth verification, per-user quotas, and abuse throttling.",
        },
      },
      {
        id: "ux-for-trust",
        heading: "4. Designing Human-in-the-Loop AI UX",
        paragraphs: [
          "No vision model knows whether a curry was cooked with one tablespoon of ghee or three, or whether a glass contains oat milk or whole milk. High-retention AI products embrace this transparently: render itemized food components with quick 0.5x / 1x / 1.5x portion steppers and inline ingredient swaps.",
          "Pair optimistic loading feedback—such as staged progress states ('Optimizing image' → 'Identifying dishes' → 'Computing macros')—so a 2.5-second inference round-trip feels purposeful rather than frozen.",
        ],
      },
    ],
    faqs: [
      {
        q: "What image resolution works best for food and object AI vision models?",
        a: "1024px on the longest side at 75–85% JPEG quality hits the sweet spot between visual fidelity and fast mobile upload speeds (~150–250KB).",
      },
      {
        q: "How do you control AI API costs in freemium mobile apps?",
        a: "Combine client-side duplicate capture checks, server-side per-user daily scan quotas tied to authenticated user IDs, tiered model routing, and response caching for barcode/standard lookups.",
      },
    ],
  },
  {
    slug: "android-crashlytics-zero-crash-mvvm-architecture",
    title:
      "Maintaining <0.01% Crash Rates at Scale: Clean MVVM, Kotlin Coroutines & Crashlytics Triage in Android",
    excerpt:
      "Battle-tested Android stability engineering practices from FinTech loan platforms and payment card systems—covering lifecycle-safe async code, strict null safety, ProGuard mapping, and Crashlytics triage.",
    category: "Android Architecture",
    publishedAt: "2026-10-30",
    updatedAt: "2026-11-11",
    readingTime: "8 min read",
    featured: false,
    gradient: "from-blue-600 via-indigo-600 to-purple-600",
    tags: ["Android", "Kotlin", "MVVM", "Firebase Crashlytics", "Clean Architecture"],
    keyTakeaways: [
      "Bind async operations strictly to viewModelScope and repeatOnLifecycle so rotated or backgrounded Activities never trigger IllegalStateException crashes.",
      "Model UI state as a single immutable sealed state stream rather than fragmented LiveData flags that go out of sync.",
      "Automate ProGuard/R8 mapping uploads in CI/CD so production stack traces remain 100% readable.",
      "Triage Crashlytics by crash-free users percentage and ANR (Application Not Responding) velocity, not raw event count alone.",
    ],
    sections: [
      {
        id: "stability-equals-trust",
        heading: "1. Why <0.01% Crash Rates Matter for Play Store Ranking and FinTech Trust",
        paragraphs: [
          "Google Play Console actively monitors Android Vitals—specifically user-perceived crash rate and ANR rate. Exceeding Google's bad-behavior thresholds directly suppresses store visibility and conversion rates. In digital lending and banking products like CreditMitra and Ondot Systems (Fiserv), even a single unhandled NullPointerException during KYC submission or card toggles erodes customer confidence immediately.",
          "Achieving 99.9%+ crash-free sessions is rarely about luck; it is the compound result of disciplined architecture, lifecycle-aware concurrency, and defensive boundary handling.",
        ],
      },
      {
        id: "single-source-mvvm",
        heading: "2. Lifecycle-Safe MVVM with Immutable StateFlow",
        paragraphs: [
          "Many legacy Android crashes stem from callback hell: network calls completing after a Fragment detaches, configuration changes firing duplicate requests, or multiple independent LiveData observers triggering conflicting navigation events.",
          "Adopt unidirectional data flow inside your ViewModels: expose a single immutable StateFlow<UiState>, wrap network/database exceptions in a typed Result wrapper at the Repository boundary, and collect UI state inside repeatOnLifecycle(Lifecycle.State.STARTED).",
        ],
        code: {
          language: "kotlin",
          filename: "CardControlViewModel.kt",
          snippet: `sealed interface CardUiState {
  data object Loading : CardUiState
  data class Ready(val isFrozen: Boolean, val limitAmount: Int) : CardUiState
  data class Error(val message: String) : CardUiState
}

class CardControlViewModel(
  private val repository: CardRepository
) : ViewModel() {

  private val _uiState = MutableStateFlow<CardUiState>(CardUiState.Loading)
  val uiState: StateFlow<CardUiState> = _uiState.asStateFlow()

  fun toggleCardFreeze(cardId: String, freeze: Boolean) {
    viewModelScope.launch {
      runCatching { repository.setCardFreeze(cardId, freeze) }
        .onSuccess { updated ->
          _uiState.value = CardUiState.Ready(updated.isFrozen, updated.limitAmount)
        }
        .onFailure { throwable ->
          if (throwable is CancellationException) throw throwable
          _uiState.value = CardUiState.Error("Unable to update card status. Please retry.")
        }
    }
  }
}`,
        },
        callout: {
          type: "note",
          title: "Never Swallow Coroutine CancellationException",
          text: "When using runCatching or broad try/catch blocks inside suspend functions, always rethrow CancellationException so structured concurrency cancels child coroutines cleanly when the user leaves the screen.",
        },
      },
      {
        id: "anr-and-crashlytics",
        heading: "3. Hunting ANRs and Setting Up Actionable Crashlytics Telemetry",
        paragraphs: [
          "Crashes are loud, but ANRs (Application Not Responding dialogs triggered when the main thread stalls for more than 5 seconds) silently poison Play Vitals. Common triggers include synchronous SharedPreferences .commit() calls on the main thread, heavy Room queries without Dispatchers.IO, and oversized View inflation.",
          "Attach custom Crashlytics non-fatal breadcrumbs—current screen route, API endpoint hash (never PII), and app state flags—before logging caught exceptions. Always ensure R8 mapping files upload automatically during Jenkins or GitHub Actions release builds.",
        ],
        bullets: [
          "Prefer DataStore or SharedPreferences .apply() over blocking .commit() on UI threads",
          "Enable StrictMode in debug builds to catch accidental disk reads or network calls on MainLooper immediately",
          "Log non-fatal exceptions for malformed API schemas so backend regressions surface before users complain",
        ],
      },
    ],
    faqs: [
      {
        q: "What is considered a healthy crash-free session rate on Google Play?",
        a: "Google Play sets its bad-behavior crash threshold around 1.09% overall (and 0.47% ANRs), while top-tier production teams target 99.9%+ (under 0.1% crash rate) or <0.01% on critical financial and core flows.",
      },
      {
        q: "Why do my Crashlytics stack traces show obfuscated names like a.b.c()?",
        a: "That happens when R8/ProGuard minification is enabled for release builds without uploading the mapping.txt file. Ensure the Firebase Crashlytics Gradle plugin is configured to upload mapping files for every release variant.",
      },
    ],
  },
  {
    slug: "nextjs-app-router-seo-schema-static-export",
    title:
      "Complete Technical SEO Guide for Next.js 15 App Router: Metadata API, JSON-LD Graphs, Sitemaps & Core Web Vitals",
    excerpt:
      "How to build fast, crawlable Next.js 15 websites using static export, typed per-route Metadata, Schema.org JSON-LD graphs, clean canonical sitemaps, and SSR-visible HTML.",
    category: "Next.js & Web",
    publishedAt: "2026-11-02",
    updatedAt: "2026-11-16",
    readingTime: "9 min read",
    featured: true,
    gradient: "from-indigo-600 via-blue-600 to-cyan-500",
    tags: ["Next.js 15", "Technical SEO", "JSON-LD", "Static Export", "Core Web Vitals"],
    keyTakeaways: [
      "Use real multi-page routes rather than #fragment links in sitemap.xml so Google discovers and indexes every distinct topic.",
      "Ensure critical headings and copy are visible in SSR/static HTML—never hide above-the-fold sections at opacity: 0 before hydration.",
      "Pair Next.js's Metadata API with Schema.org JSON-LD (@graph linking Person, WebSite, TechArticle, and BreadcrumbList) for rich search visibility.",
      "Audit bundle size and responsive WebP image dimensions to hit green Core Web Vitals (LCP < 2.5s, CLS < 0.1, INP < 200ms).",
    ],
    sections: [
      {
        id: "ssr-html-visibility",
        heading: "1. Avoid Hiding Content Behind Client Animations in Static HTML",
        paragraphs: [
          "A subtle pitfall in modern React and Next.js sites happens when developers wrap entire hero or article sections in Framer Motion elements configured with initial={{ opacity: 0 }}. During static generation (next build), React serializes those inline styles directly into the static HTML output: style=\"opacity:0\".",
          "If a crawler evaluates initial visual layout before animation triggers—or if a user visits with reduced-motion or slow JavaScript—vital headings and body text look invisible. Reserve opacity-zero transitions only for subtle progressive enhancements, or keep critical headings and copy at opacity: 1 immediately on SSR.",
        ],
        callout: {
          type: "warning",
          title: "Never Put Hash Fragment URLs (#section) Inside sitemap.xml",
          text: "Search engine sitemaps should contain only canonical, indexable page URLs (such as /about, /blog/guide-name, or /tools/json-formatter). Fragment identifiers like /#about are stripped by crawlers and signal that your domain only has a single real page.",
        },
      },
      {
        id: "typed-metadata-per-route",
        heading: "2. Exporting Unique Metadata & Canonicals Per Route",
        paragraphs: [
          "Every page on a multi-page site needs its own distinct <title>, <meta name=\"description\">, Open Graph card, and canonical URL. In Next.js 15 App Router, exporting generateMetadata from dynamic segments automatically handles deduplication and clean static HTML injection.",
        ],
        code: {
          language: "ts",
          filename: "app/blog/[slug]/page.tsx",
          snippet: `import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: \`https://example.com/blog/\${post.slug}\`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
    },
  };
}`,
        },
      },
      {
        id: "json-ld-architecture",
        heading: "3. Linking Entities with Schema.org @graph",
        paragraphs: [
          "Rather than scattering disconnected JSON-LD scripts across a page, connect entities cleanly via @id references inside a unified @graph: link your Person or Organization entity to WebSite, BreadcrumbList, and TechArticle or WebApplication nodes.",
          "For static exports (output: 'export'), remember to export const dynamic = 'force-static' inside app/sitemap.ts so Next.js generates a static sitemap.xml directly inside your out/ directory.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Next.js output: 'export' hurt SEO compared to dynamic Node SSR?",
        a: "For portfolios, blogs, documentation, and client-side developer tools, static export is often superior for SEO because pre-rendered HTML files can be served straight from CDN edge caches with near-instant TTFB.",
      },
      {
        q: "How do dynamic routes like /blog/[slug] work with output: 'export'?",
        a: "Export generateStaticParams() from your dynamic page file returning every valid slug array. Next.js pre-renders each slug into its own static HTML file at build time.",
      },
    ],
  },
  {
    slug: "google-play-apple-app-store-release-checklist",
    title:
      "Zero-Rejection Mobile App Releases: Complete Pre-Flight Checklist for Google Play Console & Apple App Store Connect",
    excerpt:
      "The exact release engineering checklist used to ship CreditMitra, Calmate AI, KetoBalanced, YogaRise, FastBetter, and FastMate AI with zero store policy rejections.",
    category: "Release & DevOps",
    publishedAt: "2026-11-05",
    updatedAt: "2026-11-15",
    readingTime: "8 min read",
    featured: false,
    gradient: "from-amber-500 via-orange-600 to-red-500",
    tags: ["Play Console", "App Store Connect", "Release Engineering", "CI/CD", "Mobile Compliance"],
    keyTakeaways: [
      "Audit Google Play Data Safety declarations and App Store Privacy Nutrition Labels against every third-party SDK (Firebase, analytics, crash reporting).",
      "Provide active demo reviewer credentials and clear screen recordings whenever features require login, KYC, or paid subscriptions.",
      "Always include accessible in-app account deletion flows if your app supports account creation.",
      "Validate targetSdkVersion deadlines, 64-bit native libraries, and ProGuard/dSYM symbols before creating release tracks.",
    ],
    sections: [
      {
        id: "why-releases-get-rejected",
        heading: "1. Why Strong Apps Still Get Delayed in Store Review",
        paragraphs: [
          "After months of development, few things frustrate product teams more than a release stuck in review rejection loops days before a marketing launch. In practice, most Google Play and Apple App Store rejections stem not from broken code, but from mismatched privacy disclosures, missing reviewer test flows, or outdated target SDK compliance.",
          "Over 8+ years of managing Google Play Console and App Store Connect releases across FinTech, wellness, EdTech, and eCommerce apps, a standardized pre-flight audit eliminates almost every avoidable rejection.",
        ],
      },
      {
        id: "privacy-and-account-deletion",
        heading: "2. Privacy Disclosures, Permissions & Mandatory Account Deletion",
        paragraphs: [
          "Both Google Play and Apple strictly enforce two rules: every permission you declare (camera, gallery, notifications, location) must have an explicit, user-visible justification, and any app supporting account creation must offer an obvious in-app account deletion option—plus a matching web deletion request URL in Play Console.",
          "For FinTech and loan apps on Google Play, additional Personal Loan App policy disclosures apply: prominently display APR ranges, minimum/maximum repayment periods, sample representative loan costs, and registered NBFC/lending partner details directly in the store listing and in-app.",
        ],
        bullets: [
          "Use Android Photo Picker instead of requesting broad READ_MEDIA_IMAGES permissions unless strictly needed",
          "Ensure privacy policy URLs are live HTTPS endpoints with no broken redirects or login walls",
          "Include visible Restore Purchases buttons on every Apple iOS subscription paywall (Guideline 3.1.2)",
        ],
      },
      {
        id: "reviewer-enablement",
        heading: "3. Reviewer Credentials & Staged Rollout Verification",
        paragraphs: [
          "App reviewers spend only a few minutes testing your build. If OTP login or KYC gates block exploration, provide a non-expiring demo reviewer credential inside App Review Information alongside concise walkthrough instructions.",
          "Before promoting from Internal Testing or TestFlight to Production, run one full install-from-scratch test on a clean device verifying onboarding, deep links, push permission prompts, and offline error states.",
        ],
        callout: {
          type: "tip",
          title: "Staged Rollouts Protect Production Ratings",
          text: "Start Google Play production releases at 10%–20% staged rollout for the first 24 hours. Watch Firebase Crashlytics and Android Vitals closely before expanding to 100%.",
        },
      },
    ],
    faqs: [
      {
        q: "Does Apple require Restore Purchases even if subscriptions sync with our backend?",
        a: "Yes. Apple App Review Guideline 3.1.2 consistently requires a visible 'Restore Purchases' control on subscription screens so users reinstalling on a new device can recover active entitlements.",
      },
      {
        q: "How should we keep Android signing keystores safe?",
        a: "Enroll in Google Play App Signing using an upload key, keep the upload keystore encrypted in secure secret storage (never committed to git), and restrict Play Console release permissions to designated leads.",
      },
    ],
  },
  {
    slug: "mobile-payment-gateway-security-fintech-best-practices",
    title:
      "Securing Payment Gateways, Loan Workflows & Card Controls in Android & React Native Apps",
    excerpt:
      "Essential FinTech engineering safeguards from building digital lending (CreditMitra) and banking card controls (Ondot/Fiserv)—covering webhook signature verification, keystore encryption, and RBI-compliant app hardening.",
    category: "Security & FinTech",
    publishedAt: "2026-11-08",
    updatedAt: "2026-11-15",
    readingTime: "8 min read",
    featured: false,
    gradient: "from-rose-600 via-red-600 to-orange-500",
    tags: ["Mobile Security", "FinTech", "Payment Gateway", "CreditMitra", "App Security"],
    keyTakeaways: [
      "Never treat client-side payment SDK success callbacks as proof of payment—always verify cryptographic webhook signatures server-side.",
      "Store session secrets exclusively in Android Keystore / iOS Keychain, never plaintext SharedPreferences or AsyncStorage.",
      "Implement Idempotency Keys on loan disbursement, e-mandate, and EMI payment APIs to prevent duplicate charges on flaky mobile networks.",
      "Disable sensitive screen previews in Android recent-apps switcher (FLAG_SECURE) on KYC, PAN/Aadhaar, and card screens.",
    ],
    sections: [
      {
        id: "never-trust-client-callbacks",
        heading: "1. Never Trust Client-Side Payment Success Callbacks Alone",
        paragraphs: [
          "In mobile lending, eCommerce, and EMI repayment apps, payment gateways like Razorpay, Cashfree, or UPI intents return a client callback once checkout completes. A critical vulnerability occurs when mobile apps immediately mark a loan EMI or order paid directly from a client API call without backend cryptographic verification.",
          "Instead, the mobile client should submit only the gateway payment ID, order ID, and HMAC signature to your backend, which verifies the signature using your server-side webhook secret before updating ledger state or triggering loan status transitions.",
        ],
        code: {
          language: "ts",
          filename: "verifyPaymentSignature.ts",
          snippet: `import crypto from "crypto";

export function verifyGatewaySignature(
  orderId: string,
  paymentId: string,
  receivedSignature: string,
  webhookSecret: string
): boolean {
  const expected = crypto
    .createHmac("sha256", webhookSecret)
    .update(\`\${orderId}|\${paymentId}\`)
    .digest("hex");

  // Use constant-time comparison to avoid timing leaks
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(receivedSignature, "utf8");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}`,
        },
      },
      {
        id: "device-and-transport-hardening",
        heading: "2. Hardware Keystore, Screen Protection & Transport Hardening",
        paragraphs: [
          "On FinTech KYC, disbursement, and payment-card screens, protect sensitive customer data against shoulder-surfing and OS task-switcher screenshots by applying WindowManager.LayoutParams.FLAG_SECURE on Android. Disable automatic Android backup (android:allowBackup=\"false\") for sensitive databases unless explicitly encrypted.",
          "Enforce HTTPS/TLS 1.2+ across all endpoints via Android Network Security Config (cleartextTrafficPermitted=\"false\"), strip verbose HTTP body logs in release builds so customer tokens and KYC identifiers never leak into logcat, and adhere strictly to least-privilege permission policies.",
        ],
        bullets: [
          "Strip debug logs automatically using BuildConfig.DEBUG checks or R8 assumevalues rules",
          "Attach short-lived idempotency keys to retryable payment and loan disbursement endpoints",
          "Validate root/tamper signals safely and enforce server-side session expiration",
        ],
      },
    ],
    faqs: [
      {
        q: "Should mobile apps store raw credit card or sensitive KYC documents locally?",
        a: "No. Rely on tokenized payment gateway SDKs for cards and encrypted short-lived server uploads for KYC verification rather than leaving plaintext documents in shared external storage.",
      },
      {
        q: "What happens if a user's internet drops right after UPI EMI payment succeeds?",
        a: "Server-side payment webhooks combined with an idempotent client reconciliation endpoint ensure the repayment ledger updates accurately even if the app closes mid-redirect.",
      },
    ],
  },
  {
    slug: "react-native-vs-native-android-ios-architecture-2026",
    title:
      "React Native vs Native Kotlin/Swift in 2026: A Team Leader's Framework for Architecture & Hiring Decisions",
    excerpt:
      "An objective, production-grounded decision matrix comparing React Native and native Android/iOS across team velocity, FinTech compliance, media workloads, hiring cost, and long-term maintenance.",
    category: "React Native",
    publishedAt: "2026-11-11",
    updatedAt: "2026-11-15",
    readingTime: "7 min read",
    featured: false,
    gradient: "from-cyan-600 via-sky-600 to-blue-700",
    tags: ["Architecture", "React Native", "Kotlin", "Swift", "Engineering Leadership"],
    keyTakeaways: [
      "React Native excels for FinTech onboarding, SaaS, AI-assistant, and health/fitness apps where unified product velocity across iOS and Android is decisive.",
      "Native Kotlin/Swift remains stronger for ultra-heavy custom camera DSP, AR/3D engines, complex background BLE hardware stacks, or OS-level widgets.",
      "Cross-platform success still requires strong native Android Studio & Xcode skills on the team for build signing, crash triage, and custom security modules.",
    ],
    sections: [
      {
        id: "beyond-hype",
        heading: "1. Moving Beyond Framework Ideology",
        paragraphs: [
          "Having led teams shipping native Android Kotlin/Java products at Fiserv and CRKB as well as React Native ecosystems like CreditMitra, Calmate AI, KetoBalanced, YogaRise, and FastMate AI, the best architectural choice is always dictated by product constraints—not tribal loyalty.",
          "With React Native's New Architecture (JSI, Fabric, Hermes), the old performance gap for typical FinTech, CRUD, AI chat, and media apps has narrowed dramatically. Yet subtle trade-offs in native module maintenance and OS release adaptation still matter enormously.",
        ],
      },
      {
        id: "decision-matrix",
        heading: "2. Practical Selection Matrix for Engineering Leaders",
        paragraphs: [
          "Evaluate your next mobile product across four dimensions: team shape, hardware proximity, release cadence, and UI complexity.",
        ],
        bullets: [
          "Choose React Native when: a lean engineering team must ship unified features simultaneously on Android and iOS, integrate REST/AI/FinTech APIs rapidly, and iterate UI frequently.",
          "Choose Native Kotlin & Swift when: your core moat relies on real-time GPU shaders, continuous low-energy Bluetooth telemetry, custom audio synthesis, or deep WearOS/watchOS parity.",
          "Hybrid Strategy: Use React Native for 90% of product screens while writing clean Kotlin/Swift native modules for specialized KYC scanners, video players, or hardware keystore encryption.",
        ],
      },
      {
        id: "why-native-knowledge-still-wins",
        heading: "3. Why Cross-Platform Teams Still Need Native Debugging Fluency",
        paragraphs: [
          "Every successful React Native team eventually encounters a Gradle dependency conflict, an Xcode provisioning error, an iOS background audio interruption, or a native ANR. Teams where developers understand AndroidManifest permissions, Gradle flavors, and Xcode build phases ship weeks faster than teams treating native folders as black boxes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a React Native app realistically match native startup and scroll feel?",
        a: "Yes, for over 90% of consumer and B2B apps—provided you use Hermes, Reanimated 3 worklets, FlashList/optimized FlatLists, and clean image sizing.",
      },
      {
        q: "Is Expo or bare React Native better for production teams?",
        a: "Modern Expo with Continuous Native Generation (CNG) plus custom Config Plugins gives most teams clean native customization without sacrificing easy upgrades; bare workflows make sense when maintaining specialized FinTech or proprietary native SDKs.",
      },
    ],
  },
  {
    slug: "ai-assisted-engineering-workflow-cursor-claude",
    title:
      "How Engineering Teams Ship Faster Without Technical Debt Using Cursor AI, Claude & Strict Code Review Gates",
    excerpt:
      "A senior software engineer's blueprint for combining AI coding assistants with strict TypeScript types, architectural boundaries, and verification gates so speed never degrades code quality.",
    category: "AI Engineering",
    publishedAt: "2026-11-14",
    updatedAt: "2026-11-16",
    readingTime: "7 min read",
    featured: false,
    gradient: "from-violet-600 via-purple-600 to-pink-600",
    tags: ["AI Workflows", "Team Leadership", "Cursor AI", "Claude", "Code Quality"],
    keyTakeaways: [
      "AI accelerates boilerplate, test authoring, and refactoring—but senior engineers must own data modeling, security boundaries, and state architecture.",
      "Always pair AI-generated code with strict TypeScript, ESLint, and small focused PRs under 300–400 changed lines.",
      "Eliminate copy-pasted AI variants by prompting for shared helpers and central data schemas first.",
    ],
    sections: [
      {
        id: "velocity-trap",
        heading: "1. Avoiding the AI Technical-Debt Trap",
        paragraphs: [
          "AI coding assistants like Cursor AI, Claude, and ChatGPT have dramatically raised individual developer output. However, teams that merge unreviewed AI-generated code quickly accumulate silent bugs: duplicated utility functions, subtle race conditions in useEffect hooks, mismatched Tailwind classes, and brittle type assertions.",
          "As a Senior Software Engineer and Team Leader, the goal is turning AI into a disciplined force multiplier rather than a source of unpredictable regressions.",
        ],
      },
      {
        id: "team-guardrails",
        heading: "2. Four Guardrails That Keep AI-Assisted Codebases Clean",
        paragraphs: [
          "In our day-to-day mobile and Next.js engineering workflows, four practices ensure velocity translates directly into lasting product reliability:",
        ],
        bullets: [
          "Schema-First Design: Define TypeScript interfaces and API response contracts before asking AI to scaffold UI components.",
          "Zero Duplication Reviews: Flag repeated helper logic across PRs immediately and consolidate into shared lib/ utilities.",
          "Strict Static Checks: Treat TypeScript strict errors, ESLint warnings, and production build checks as hard merge gates.",
          "Security & Secret Audits: Verify every API integration uses environment variables properly and keeps authentication/signature checks server-side.",
        ],
      },
      {
        id: "review-checklist",
        heading: "3. What Senior Reviewers Check First",
        paragraphs: [
          "When reviewing AI-assisted PRs, focus less on syntax formatting and more on edge cases: null/empty states, loading and error feedback, cleanup of timers/listeners, accessibility labels, and bundle impact.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does using AI coding tools replace foundational computer science knowledge?",
        a: "No—if anything, it amplifies the value of strong fundamentals. Understanding concurrency, memory lifecycles, security boundaries, and clean architecture is what lets you spot subtle flaws in generated code.",
      },
      {
        q: "Where do AI coding tools save the most time for mobile & web teams?",
        a: "TypeScript interface scaffolding, unit test edge cases, repetitive form validation, SVG/Tailwind UI variations, and migrating legacy components to modern hooks or App Router patterns.",
      },
    ],
  },
]

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug)
}

export function getBlogCategories(): string[] {
  return Array.from(new Set(BLOG_POSTS.map((post) => post.category)))
}
