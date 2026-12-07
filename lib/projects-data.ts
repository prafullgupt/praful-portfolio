export interface ProjectItem {
  id: string
  name: string
  category: "mobile" | "web" | "enterprise"
  badge: string
  company: string
  period?: string
  rating?: string
  status: string
  isLive: boolean
  isFlagship?: boolean
  description: string
  problem: string
  solution: string
  architecture: string[]
  impact: string[]
  highlights: string[]
  technologies: string[]
  playStoreUrl?: string
  webUrl?: string
  githubUrl?: string
  logo: string
  logoVariant?: "full" | "contained"
  accentColor: string
  glowColor: string
  gradient: string
}

export const ALL_PROJECTS: ProjectItem[] = [
  {
    id: "creditmitra-fintech",
    name: "CreditMitra - Instant Personal Loan",
    category: "mobile",
    badge: "Live FinTech App",
    company: "Samcint Solutions Pvt. Ltd.",
    period: "2024 - Present",
    rating: "4.8 ★",
    status: "Live on Google Play & Web",
    isLive: true,
    isFlagship: true,
    description:
      "Instant personal loan and digital financial services platform delivering quick, paperless loans up to ₹5,00,000 to salaried professionals with instant digital KYC, automated eligibility verification, and secure disbursements.",
    problem:
      "Salaried applicants seeking short-term credit frequently abandon legacy loan portals due to slow branch paperwork, fragmented KYC verification, and unclear repayment schedules.",
    solution:
      "Spearheaded React Native and native Android engineering for a seamless digital loan application workflow featuring paperless e-KYC, real-time credit eligibility checks, and transparent EMI/repayment tracking aligned with RBI & NBFC lending standards.",
    architecture: [
      "React Native + native Android Java bridges with strict encrypted network transport",
      "Multi-step paperless KYC workflow with resilient offline-recovery state management",
      "Payment gateway & automated e-mandate / repayment schedule integration",
      "Firebase Crashlytics and telemetry keeping crash-free sessions above 99.9%",
    ],
    impact: [
      "Live on Google Play Store (4.8 ★) and creditmitra.in",
      "Streamlined end-to-end paperless loan onboarding from days to minutes",
      "99.9% crash-free session reliability across diverse Android handsets",
    ],
    highlights: [
      "Complete digital loan application journey with instant approval engine",
      "Secure paperless KYC verification & credit score integration",
      "Seamless payment gateway & automated repayment schedule",
      "High-performance native Android experience with 99.9% crash-free sessions",
    ],
    technologies: [
      "React Native",
      "Android",
      "Core Java",
      "TypeScript",
      "REST APIs",
      "Payment Gateway",
      "Firebase",
      "FinTech Security",
    ],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.creditmitra",
    webUrl: "https://www.creditmitra.in/",
    logo: "/images/projects/creditmitra-fintech.png",
    logoVariant: "full",
    accentColor: "#2563eb",
    glowColor: "rgba(37, 99, 235, 0.4)",
    gradient: "from-blue-600 via-indigo-600 to-sky-500",
  },
  {
    id: "calmate-ai",
    name: "Calmate AI",
    category: "mobile",
    badge: "Flagship AI App",
    company: "Harshit Infosolutions",
    period: "2023 - 2024",
    rating: "4.8 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: true,
    description:
      "AI-driven nutrition & fitness intelligence app. Analyzes meal photos with computer vision to calculate real-time calorie counts, macro breakdowns, and generates predictive health insights.",
    problem:
      "Traditional calorie-tracking apps suffer from high user drop-off because manually searching and weighing every ingredient takes several minutes per meal.",
    solution:
      "Engineered a low-latency camera-to-inference pipeline in React Native that captures meal photos, compresses images client-side without losing plate detail, streams structured nutrition extraction via multimodal vision APIs, and lets users adjust portions in one tap.",
    architecture: [
      "React Native modular feature architecture with Redux Toolkit state normalization",
      "Client-side image optimization & pre-upload compression reducing payload size by 72%",
      "Firebase authentication, offline-first meal history sync",
      "60fps animated macro rings and weekly metabolic trend charts",
    ],
    impact: [
      "Live on Google Play Store with 4.8 ★ user rating",
      "Reduced meal logging time from ~3 minutes to under 10 seconds",
      "Maintained >99.9% crash-free user sessions via Firebase Crashlytics monitoring",
    ],
    highlights: [
      "Real-time food photo analysis with AI Vision",
      "Automated macro nutrient calculator & logging",
      "Personalized daily metabolic reports",
      "Smooth 60fps animations with React Native",
    ],
    technologies: ["React Native", "AI Vision", "Node.js", "Firebase", "Redux", "TypeScript"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.calmate.ai&hl=en_IN",
    logo: "/images/projects/calmate-ai.png",
    logoVariant: "full",
    accentColor: "#10b981",
    glowColor: "rgba(16, 185, 129, 0.4)",
    gradient: "from-emerald-500 via-teal-600 to-cyan-600",
  },
  {
    id: "ayuryog-wellness",
    name: "Ayuryog - Wellness Platform",
    category: "web",
    badge: "Flagship Web App",
    company: "Personal Project",
    period: "2024",
    rating: "Top SEO Rank",
    status: "Live Web Platform",
    isLive: true,
    isFlagship: true,
    description:
      "High-performance full-stack Ayurvedic wellness web platform built with Next.js 14 App Router, dynamic blog engine, reusable component architecture, and Cloudflare Edge caching.",
    problem:
      "Holistic wellness content platforms often suffer from sluggish client-side rendering, poor Core Web Vitals, and disorganized article routing that hurt organic search discovery.",
    solution:
      "Architected an App Router web platform with statically pre-rendered editorial pages, structured Schema.org JSON-LD metadata, semantic typography, and Cloudflare edge caching for sub-second response times.",
    architecture: [
      "Next.js 14 App Router with React Server Components and static generation",
      "Dynamic blog routing with category taxonomy and structured metadata",
      "Cloudflare CDN edge caching and image optimization pipeline",
      "Reusable design system built with TypeScript and Tailwind CSS",
    ],
    impact: [
      "Sub-second Time to First Byte (TTFB) across global edge nodes",
      "7+ dynamically generated content pages with rich search snippets",
      "Clean, crawlable semantic HTML structure passing Core Web Vitals",
    ],
    highlights: [
      "Next.js 14 App Router with Server-Side Rendering (SSR)",
      "7+ dynamic routes with dynamic markdown/CMS blog routing",
      "SEO #1 targeted metadata & Schema.org integration",
      "Edge-cached assets delivering sub-second TTFB",
    ],
    technologies: ["Next.js 14", "TypeScript", "Tailwind CSS", "Cloudflare", "GoDaddy", "Git"],
    webUrl: "https://ayuryog.life/",
    githubUrl: "https://github.com/prafullgupt/ayuryog-nextjs",
    logo: "/images/projects/ayuryog-wellness.png",
    logoVariant: "contained",
    accentColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.4)",
    gradient: "from-purple-600 via-indigo-600 to-violet-500",
  },
  {
    id: "fastmate-ai",
    name: "FastMate AI",
    category: "mobile",
    badge: "AI Health Assistant",
    company: "Harshit Infosolutions",
    period: "2023 - 2024",
    rating: "4.9 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: false,
    description:
      "AI-powered intermittent fasting assistant providing hyper-personalized fasting schedules, circadian rhythm insights, and adaptive health coaching tailored to metabolic stages.",
    problem:
      "Fixed fasting timers ignore user sleep schedules, energy dips, and hydration habits, causing many beginners to abandon intermittent fasting within the first week.",
    solution:
      "Designed an adaptive fasting coach that combines deterministic metabolic stage milestones with conversational LLM guidance, background-resilient local timers, and intelligent hydration reminders.",
    architecture: [
      "Deterministic timestamp-based fasting timer resilient to app kills and device reboots",
      "Prompt-engineered AI assistant contextualized with user fasting window & hydration logs",
      "Local-first persistence with seamless cloud backup",
      "Timezone-aware local push notification scheduler",
    ],
    impact: [
      "4.9 ★ rating on Google Play Store",
      "Zero timer drift even across device restarts and Doze mode",
      "High daily retention driven by contextual stage insights",
    ],
    highlights: [
      "Circadian rhythm adaptive fasting timer",
      "LLM-backed daily hydration & fasting coaching",
      "Biometric tracking and custom goal milestones",
      "Native push notifications for fasting intervals",
    ],
    technologies: ["React Native", "OpenAI / Claude API", "TypeScript", "Tailwind", "AsyncStorage"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=app.fastmate.ai",
    logo: "/images/projects/fastmate-ai.png",
    logoVariant: "full",
    accentColor: "#06b6d4",
    glowColor: "rgba(6, 182, 212, 0.4)",
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
  },
  {
    id: "ketobalanced",
    name: "KetoBalanced",
    category: "mobile",
    badge: "Diet & Fitness Tracker",
    company: "Harshit Infosolutions",
    period: "2023 - 2024",
    rating: "4.7 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: false,
    description:
      "Specialized low-carb keto diet tracking app featuring customized meal plans, curated video workout sessions, and interactive recipe libraries with micro/macro accounting.",
    problem:
      "Users following ketogenic diets need strict net-carb accounting alongside accessible low-carb recipes and guided workouts in one reliable experience.",
    solution:
      "Led cross-platform engineering for personalized meal plan generation, smooth video workout playback using ExoPlayer/AVPlayer bridges, and a searchable library of 500+ structured recipes.",
    architecture: [
      "Cross-platform React Native UI backed by native video playback optimization",
      "Macro & net-carb calculation engine with daily/weekly budget accounting",
      "In-app subscription entitlement sync across Play Billing & StoreKit",
      "Firebase analytics funnel tracking onboarding and meal plan completion",
    ],
    impact: [
      "4.7 ★ Google Play rating across thousands of active users",
      "500+ curated low-carb recipes indexed for instant filtering",
      "Zero store compliance rejections across continuous release cycles",
    ],
    highlights: [
      "Custom keto meal planner algorithm",
      "High-definition video workout player integration",
      "Over 500+ verified low-carb recipes",
      "In-app subscriptions and member gating",
    ],
    technologies: ["React Native", "Android Studio", "Xcode", "ExoPlayer", "Firebase"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.ketoplan.lowcarb.tracker",
    logo: "/images/projects/ketobalanced.png",
    logoVariant: "full",
    accentColor: "#f59e0b",
    glowColor: "rgba(245, 158, 11, 0.4)",
    gradient: "from-amber-500 via-orange-600 to-rose-500",
  },
  {
    id: "fastbetter",
    name: "FastBetter",
    category: "mobile",
    badge: "Fasting & Habit Coach",
    company: "Harshit Infosolutions",
    period: "2023 - 2024",
    rating: "4.8 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: false,
    description:
      "Comprehensive fasting tracker built to help users achieve sustainable weight loss through goal milestones, hydration tracking, and fasting stage visualizations.",
    problem:
      "Users often feel discouraged during longer fasts because they cannot visualize what physiological benefits occur hour-by-hour.",
    solution:
      "Built an interactive SVG metabolic timeline paired with hydration loggers, streak gamification, and zero-lag local persistence for instant app startup.",
    architecture: [
      "Redux Toolkit + persisted local storage for sub-second cold starts",
      "Custom vector SVG progress arcs synced to metabolic phases",
      "Scheduled local notification alerts across timezones",
    ],
    impact: [
      "4.8 ★ Play Store user rating",
      "Sub-second cold launch speed on mid-range Android hardware",
      "Sustained multi-week user streak engagement",
    ],
    highlights: [
      "Visual timeline of metabolic fasting stages",
      "Interactive hydration & streak logger",
      "Zero-lag local state persistence",
      "Multi-timezone automated notification alarms",
    ],
    technologies: ["React Native", "Redux Toolkit", "Local Notifications", "SVG Charts"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=fastbetter.fastingtracker.weightloss",
    logo: "/images/projects/fastbetter.png",
    logoVariant: "full",
    accentColor: "#3b82f6",
    glowColor: "rgba(59, 130, 246, 0.4)",
    gradient: "from-blue-600 via-indigo-600 to-cyan-500",
  },
  {
    id: "yogarise",
    name: "YogaRise",
    category: "mobile",
    badge: "Mindfulness & Yoga",
    company: "Harshit Infosolutions",
    period: "2023 - 2024",
    rating: "4.7 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: false,
    description:
      "Holistic yoga & mindfulness app offering guided video routines, breathing exercises, and customized wellness habits tailored to daily energy levels.",
    problem:
      "Yoga and meditation apps frequently suffer from video buffering interruptions, choppy breathing animations, or inability to practice offline.",
    solution:
      "Implemented clean MVVM media controllers with offline video/audio routine caching, background audio support, and Reanimated 3 breathing visuals locked to 60fps.",
    architecture: [
      "Clean MVVM presentation separation with Reanimated 3 worklet animations",
      "ExoPlayer adaptive bitrate streaming + local offline download manager",
      "Background audio session handling across lock screens",
    ],
    impact: [
      "4.7 ★ rating on Google Play Store",
      "Seamless offline playback for commuters and travelers",
      "Jitter-free guided pranayama & breathing animations",
    ],
    highlights: [
      "HD guided yoga class video playback",
      "Custom interval breathing timer",
      "Offline routine caching for travel",
      "Clean MVVM architecture with background audio",
    ],
    technologies: ["React Native", "ExoPlayer", "Clean MVVM", "Reanimated 3"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=yogarise.wellness.yoga",
    logo: "/images/projects/yogarise.png",
    logoVariant: "full",
    accentColor: "#ec4899",
    glowColor: "rgba(236, 72, 153, 0.4)",
    gradient: "from-pink-500 via-rose-600 to-purple-600",
  },
  {
    id: "next-door-hub",
    name: "Next Door Hub",
    category: "mobile",
    badge: "PG & Living Booking",
    company: "CRKB IT Solutions",
    period: "2021 - 2022",
    rating: "4.6 ★",
    status: "Live on Google Play",
    isLive: true,
    isFlagship: false,
    description:
      "Full-featured PG and hostel room discovery & booking app. Allows college students and young professionals to explore verified accommodations, chat with owners, and pay deposits online.",
    problem:
      "Students relocating to new cities struggled with unverified listings, middleman brokerage fees, and opaque room availability.",
    solution:
      "Architected a native Android Kotlin/Java marketplace connecting seekers directly with verified PG owners, featuring map radius search, real-time bed inventory, and digital booking deposits.",
    architecture: [
      "Native Android Java/Kotlin application following MVVM + Repository pattern",
      "Google Maps SDK clustering for neighborhood discovery",
      "Firebase Realtime/FCM notifications for instant owner inquiries",
      "Payment gateway SDK with server-side transaction verification",
    ],
    impact: [
      "4.6 ★ rating on Google Play Store",
      "Direct owner-to-tenant communication eliminating broker friction",
      "Reliable end-to-end digital deposit workflow",
    ],
    highlights: [
      "Geo-location based PG room discovery with Google Maps",
      "Direct chat & calling with verified property owners",
      "Integrated online booking & deposit payment gateway",
      "Real-time room availability matrix",
    ],
    technologies: ["Android Java/Kotlin", "Payment Gateway", "Google Maps SDK", "Firebase"],
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.nextdoor.app",
    logo: "/images/projects/next-door-hub.svg",
    logoVariant: "full",
    accentColor: "#6366f1",
    glowColor: "rgba(99, 102, 241, 0.4)",
    gradient: "from-indigo-600 via-blue-600 to-purple-600",
  },
  {
    id: "humble-info-tech",
    name: "Humble Info Tech",
    category: "web",
    badge: "Corporate Showcase",
    company: "Personal Project",
    period: "2024",
    status: "Live Web Platform",
    isLive: true,
    isFlagship: false,
    description:
      "Modern corporate platform built using Next.js 14 App Router, dynamic services presentation, lead generation contact pipeline, and high-conversion landing page layouts.",
    problem:
      "Growing technology consultancies need fast, authoritative digital storefronts that communicate service capabilities cleanly across mobile and desktop viewports.",
    solution:
      "Delivered a responsive Next.js 14 corporate portal featuring structured service pages, motion-enhanced sections, EmailJS lead capture, and Cloudflare edge protection.",
    architecture: [
      "Next.js 14 App Router with modular UI sections",
      "Responsive Tailwind CSS layout grid and dark/light theme support",
      "EmailJS direct lead dispatch pipeline",
    ],
    impact: [
      "Live production corporate website at humbleinfotech.com",
      "Streamlined client inquiry flow without backend maintenance overhead",
    ],
    highlights: [
      "Full Next.js 14 dynamic pages & components",
      "Interactive service showcase with smooth animations",
      "Integrated EmailJS inquiry dispatch system",
      "Ultra-responsive CSS grid system",
    ],
    technologies: ["Next.js 14", "React.js", "Tailwind CSS", "Framer Motion", "Cloudflare"],
    webUrl: "https://www.humbleinfotech.com/",
    logo: "/images/projects/humble-info-tech.png",
    logoVariant: "contained",
    accentColor: "#0284c7",
    glowColor: "rgba(2, 132, 199, 0.4)",
    gradient: "from-sky-500 via-blue-600 to-indigo-600",
  },
  {
    id: "lead-management-crm",
    name: "Lead Management CRM",
    category: "web",
    badge: "Enterprise CRM",
    company: "Personal Project",
    period: "2024",
    status: "Enterprise System",
    isLive: false,
    isFlagship: false,
    description:
      "Full-stack enterprise CRM platform with 15+ dynamic views, role-based access control (RBAC), multi-stage sales pipeline tracking, and RESTful microservices integration.",
    problem:
      "Sales teams managing multi-channel leads in spreadsheets lose follow-ups, lack permission isolation between managers and agents, and miss conversion insights.",
    solution:
      "Built a full-stack Next.js & Node.js CRM featuring granular RBAC permissions, Kanban deal pipelines, automated follow-up reminders, and executive conversion analytics.",
    architecture: [
      "15+ dynamic Next.js App Router views with middleware route protection",
      "JWT-authenticated REST APIs backed by PostgreSQL relational schemas",
      "Role-Based Access Control (Admin, Manager, Sales Executive)",
    ],
    impact: [
      "Centralized lead lifecycle tracking across 15+ operational workflows",
      "Enforced data access boundaries via RBAC and audit trails",
    ],
    highlights: [
      "15+ dynamic views with role-based access control (RBAC)",
      "Real-time lead scoring & Kanban pipeline boards",
      "JWT-authenticated secure REST APIs",
      "Analytics dashboards with conversion reporting",
    ],
    technologies: ["Next.js 14", "Node.js", "PostgreSQL", "REST APIs", "Tailwind CSS"],
    logo: "/images/projects/lead-management-crm.svg",
    logoVariant: "full",
    accentColor: "#14b8a6",
    glowColor: "rgba(20, 184, 166, 0.4)",
    gradient: "from-teal-500 via-emerald-600 to-cyan-600",
  },
  {
    id: "rptech-service",
    name: "RPTECH Study & Exam App",
    category: "enterprise",
    badge: "EdTech Platform",
    company: "CRKB IT Solutions",
    period: "2021 - 2022",
    status: "Educational Platform",
    isLive: false,
    isFlagship: false,
    description:
      "Comprehensive educational app providing students with encrypted eBooks, timed practice tests, instant answer grading, and study progress analytics.",
    problem:
      "Coaching institutes distributing PDFs via messaging apps faced rampant content piracy and lacked structured mock-test scoring.",
    solution:
      "Engineered a native Android EdTech app featuring protected in-app eBook rendering, timed mock tests with negative marking support, and instant percentile rank generation.",
    architecture: [
      "Native Android Java client communicating with PHP REST APIs & MySQL",
      "Protected local caching preventing unauthorized external file sharing",
      "In-app payment integration for unlocking test series and course bundles",
    ],
    impact: [
      "Enabled digital course monetization with protected study material",
      "Automated test grading and instant student performance breakdowns",
    ],
    highlights: [
      "Encrypted eBook reader with offline download capability",
      "Timed online examination system with real-time timers",
      "Automated result computation and rank generation",
      "Payment integration for premium test series",
    ],
    technologies: ["Android Java", "PHP REST API", "MySQL", "In-App Payments"],
    logo: "/images/projects/rptech-service.svg",
    logoVariant: "full",
    accentColor: "#f97316",
    glowColor: "rgba(249, 115, 22, 0.4)",
    gradient: "from-orange-500 via-amber-600 to-red-500",
  },
  {
    id: "jmj-sports",
    name: "JMJ Sports Marketplace",
    category: "enterprise",
    badge: "E-Commerce App",
    company: "CRKB IT Solutions",
    period: "2021 - 2022",
    status: "E-Commerce System",
    isLive: false,
    isFlagship: false,
    description:
      "Online sports equipment marketplace app supporting doorstep delivery, real-time inventory management, cart workflows, and multiple payment methods.",
    problem:
      "Regional sports retailers lacked a mobile storefront supporting both instant digital UPI payments and cash-on-delivery (COD) order tracking.",
    solution:
      "Built an end-to-end Android commerce client with categorized catalog search, persistent cart state, dual payment gateway integration, and live order status push alerts.",
    architecture: [
      "Native Android client with RESTful PHP backend & MySQL inventory ledger",
      "Razorpay/UPI online checkout plus Cash-on-Delivery verification",
      "FCM order dispatch notifications and admin fulfillment panel",
    ],
    impact: [
      "Unified online and COD purchasing into a single mobile checkout",
      "Reduced order status support calls via automated push updates",
    ],
    highlights: [
      "Categorized sports catalog with instant search",
      "Dual payment gateway (Online UPI/Cards + COD)",
      "Order lifecycle tracking with push notifications",
      "Admin order dispatch dashboard",
    ],
    technologies: ["Android Native", "PHP API", "MySQL", "Razorpay / UPI"],
    logo: "/images/projects/jmj-sports.svg",
    logoVariant: "full",
    accentColor: "#ef4444",
    glowColor: "rgba(239, 68, 68, 0.4)",
    gradient: "from-red-500 via-rose-600 to-amber-600",
  },
  {
    id: "mytutorsonline",
    name: "Mytutorsonline & Lotusamaze",
    category: "web",
    badge: "E-Learning Portals",
    company: "Lotusamaze IT Solutions",
    period: "2018 - 2021",
    status: "Live Web Portals",
    isLive: true,
    isFlagship: false,
    description:
      "Live interactive tutoring and corporate study portals enabling students to book online 1-on-1 video lessons, take mock exams, and access IT technical training courses.",
    problem:
      "Students seeking personalized tutoring needed a unified portal to schedule 1-on-1 live classes, pay securely online, and complete practice evaluations.",
    solution:
      "Led full-stack PHP Laravel & MySQL web development for tutor scheduling calendars, student assessment modules, and integrated online payment checkout.",
    architecture: [
      "PHP Laravel MVC architecture with MySQL relational database",
      "Role-separated student, tutor, and administrator portals",
      "Interactive timed test engine and dynamic scorecard generation",
    ],
    impact: [
      "Live web platform serving students across IT and academic subjects",
      "Streamlined online session booking and fee collection",
    ],
    highlights: [
      "Tutor booking and session scheduling calendar",
      "Interactive assessment tests with scorecards",
      "Course catalogs with student dashboards",
      "Secure payment checkout for study materials",
    ],
    technologies: ["PHP Laravel", "MySQL", "JavaScript", "HTML5", "CSS3"],
    webUrl: "https://www.mytutorsonline.com/",
    logo: "/images/projects/mytutorsonline.png",
    logoVariant: "contained",
    accentColor: "#8b5cf6",
    glowColor: "rgba(139, 92, 246, 0.4)",
    gradient: "from-purple-600 via-indigo-600 to-blue-600",
  },
]
