import { createElement } from "react";

const experienceStartYear = 2018;
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://praful-gupta-portfolio.vercel.app";
export const adsenseClientId = process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT_ID || "ca-pub-6386302858967654";

export function buildPageMetadata({
  title,
  description,
  path,
  keywords = [],
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article" | "profile";
}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteUrl}${normalizedPath === "/" ? "/" : normalizedPath}`;

  return {
    title,
    description,
    keywords: [...keywords, "Praful Gupta", "Senior Software Engineer", "React Native", "Next.js"],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "Praful Gupta Official Portfolio",
      locale: "en_US",
      type,
      images: [
        {
          url: `${siteUrl}/images/PrafulGupta.png`,
          width: 1200,
          height: 630,
          alt: title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [`${siteUrl}/images/PrafulGupta.png`],
    },
  };
}

export const MetaInfo = {
  // Comprehensive SEO Optimized for "Praful Gupta" & "प्रफुल गुप्ता" #1 Google Ranking
  metadataBase: new URL(siteUrl),
  title: {
    default: "Praful Gupta (प्रफुल गुप्ता) | Senior Application & Web Developer | Team Leader",
    template: "%s | Praful Gupta (प्रफुल गुप्ता)",
  },
  description: "Official portfolio of Praful Gupta (प्रफुल गुप्ता) — Senior Application Developer & Team Leader with 8+ years of experience in React Native, Android, iOS & AI.",
  
  other: {
    "google-adsense-account": adsenseClientId,
    "google-site-verification": "Pm8OWsSbTVBy-y-45hYhCUhRqAUshPTa4p8qyfykuOY",
  },

  verification: {
    google: [
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "google60d5871884da3454",
      process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION_DOMAIN || "Pm8OWsSbTVBy-y-45hYhCUhRqAUshPTa4p8qyfykuOY"
    ],
  },

  // Keywords — targeted for Google English & Hindi search queries
  keywords: [
    // Primary English Search Queries
    "Praful Gupta",
    "Prafull Gupta",
    "Praful Gupta Developer",
    "Praful Gupta Portfolio",
    "Praful Gupta Website",
    "Praful Gupta Official",
    "Praful Gupta Senior Developer",
    "Praful Gupta Team Leader",
    "Praful Gupta React Native",
    "Praful Gupta Android Developer",
    "Praful Gupta iOS Developer",
    "Praful Gupta Next.js",
    "Praful Gupta Full Stack Developer",
    "Praful Gupta Meerut",
    "Praful Gupta Noida",
    "Praful Gupta Delhi NCR",
    "Praful Gupta Harshit Infosolutions",
    "Praful Gupta Samcint Solutions",
    "Praful Gupta CreditMitra",
    "CreditMitra Developer Praful Gupta",
    "Senior Software Engineer Praful Gupta",
    "prafulgupt",
    "prafullgoel7",
    "Praful Gupta AI Developer",
    "Praful Gupta Senior Application Developer",
    
    // Devanagari / Hindi Voice & Typed Queries
    "प्रफुल गुप्ता",
    "प्रफुल्ल गुप्ता",
    "प्रफुल गुप्ता डेवलपर",
    "प्रफुल गुप्ता पोर्टफोलियो",
    "प्रफुल गुप्ता वेबसाइट",
    "प्रफुल गुप्ता रिएक्ट नेटिव",
    "प्रफुल गुप्ता सीनियर डेवलपर",
    "प्रफुल गुप्ता टीम लीडर",
    "प्रफुल गुप्ता मेरठ",
    "प्रफुल गुप्ता नोएडा",
    "प्रफुल गुप्ता हर्षित इन्फोसोल्यूशंस",
    "प्रफुल गुप्ता सैमसिंट सॉल्यूशंस",
    "प्रफुल गुप्ता क्रेडिटमित्र",

    // Image Search specific keywords
    "Praful Gupta photo",
    "Praful Gupta image",
    "Praful Gupta picture",
    "Praful Gupta profile picture",
    "Praful Gupta DP",
    "प्रफुल गुप्ता फोटो",
    "प्रफुल गुप्ता तस्वीर",
    "प्रफुल गुप्ता इमेज",

    // Project & Skill associations
    "KetoBalanced Praful Gupta",
    "FastBetter Praful Gupta",
    "YogaRise Praful Gupta",
    "Calmate AI Praful Gupta",
    "React Native Developer India",
    "Senior Mobile App Developer India",
    "Senior Application Developer India",
  ],
  
  // Authors & Creators
  authors: [{ name: "Praful Gupta", url: "https://github.com/prafullgupt" }],
  creator: "Praful Gupta",
  publisher: "Praful Gupta",
  
  // Search Engine Crawling Directives
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  
  // Canonical URL
  alternates: {
    canonical: `${siteUrl}/`,
  },
  
  // Open Graph — Facebook, LinkedIn, WhatsApp, Google Discover
  openGraph: {
    title: "Praful Gupta (प्रफुल गुप्ता) | Senior Application & Web Developer | Team Leader",
    description: "Official portfolio of Praful Gupta (प्रफुल गुप्ता): Senior Application Developer & Team Leader with 8+ years experience in React Native, Android, iOS, Next.js, and AI solutions.",
    url: `${siteUrl}/`,
    siteName: "Praful Gupta Official Portfolio",
    locale: "en_US",
    alternateLocale: ["hi_IN"],
    type: "profile",
    images: [
      {
        url: `${siteUrl}/images/PrafulGupta.png`,
        width: 1200,
        height: 630,
        alt: "Praful Gupta (प्रफुल गुप्ता) - Senior Application & Web Developer, Team Leader",
        type: "image/png",
      },
      {
        url: `${siteUrl}/images/PrafulGupta.png`,
        width: 800,
        height: 800,
        alt: "Praful Gupta (प्रफुल गुप्ता) - Senior Mobile & Web Developer Profile Photo",
        type: "image/png",
      },
    ],
  },
  
  // Twitter / X Cards
  twitter: {
    card: "summary_large_image",
    title: "Praful Gupta (प्रफुल गुप्ता) | Senior Application Developer",
    description: "Senior Application Developer & Team Leader with 8+ years experience building world-class mobile & web applications.",
    images: [
      {
        url: `${siteUrl}/images/PrafulGupta.png`,
        alt: "Praful Gupta (प्रफुल गुप्ता) - Senior Mobile & Web Developer",
      },
    ],
  },
  
  // Icons — Circular SVG Favicon & High-Res App Icons for Mobile SERP
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/images/PrafulGupta.png", type: "image/png", sizes: "192x192" },
      { url: "/images/PrafulGupta.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: ["/favicon.svg"],
    apple: [
      { url: "/favicon.svg", sizes: "180x180", type: "image/svg+xml" },
      { url: "/images/PrafulGupta.png", sizes: "180x180", type: "image/png" },
    ],
  },
  
  manifest: "/manifest.json",

  category: "technology",
  classification: "Portfolio, Software Development, Mobile Development, Full Stack",
  referrer: "origin-when-cross-origin",
  applicationName: "Praful Gupta Portfolio",
  generator: "Next.js",
  
  appleWebApp: {
    capable: true,
    title: "Praful Gupta",
    statusBarStyle: "black-translucent",
  },
  
  formatDetection: {
    telephone: true,
    date: true,
    address: true,
    email: true,
    url: true,
  },
};

export function StructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      // 1. High-Resolution Profile Image Entity (Google Images #1 Ranking Target)
      {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#profile-photo`,
        name: "Praful Gupta (प्रफुल गुप्ता)",
        alternateName: [
          "Praful Gupta Photo",
          "प्रफुल गुप्ता फोटो",
          "Praful Gupta Profile Picture",
          "Praful Gupta Image",
          "Praful Gupta DP",
          "Praful Gupta Senior Developer Photo"
        ],
        contentUrl: `${siteUrl}/images/PrafulGupta.png`,
        url: `${siteUrl}/images/PrafulGupta.png`,
        thumbnailUrl: `${siteUrl}/images/PrafulGupta.png`,
        caption: "Praful Gupta (प्रफुल गुप्ता) - Senior Application & Web Developer, Team Leader",
        description: "Official portrait and profile photo of Praful Gupta (प्रफुल गुप्ता), Senior Application Developer, Team Leader and Mobile/Web Architect.",
        width: 800,
        height: 800,
        encodingFormat: "image/png",
        creditText: "Praful Gupta",
        copyrightNotice: "© 2026 Praful Gupta. All Rights Reserved.",
        representativeOfPage: true,
        creator: {
          "@id": `${siteUrl}/#person`
        },
        author: {
          "@id": `${siteUrl}/#person`
        }
      },

      // 2. Person Entity (Google Knowledge Graph)
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: "Praful Gupta",
        alternateName: [
          "प्रफुल गुप्ता",
          "प्रफुल्ल गुप्ता",
          "Prafull Gupta",
          "prafulgupt",
          "Prafull Goel",
          "Praful Gupta Developer",
          "प्रफुल गुप्ता डेवलपर"
        ],
        givenName: "Praful",
        familyName: "Gupta",
        gender: "https://schema.org/Male",
        nationality: {
          "@type": "Country",
          name: "India"
        },
        url: `${siteUrl}/`,
        image: {
          "@id": `${siteUrl}/#profile-photo`
        },
        photo: `${siteUrl}/images/PrafulGupta.png`,
        jobTitle: "Senior Software Engineer & Team Leader",
        worksFor: {
          "@type": "Organization",
          name: "Samcint Solutions Private Limited",
          url: "https://www.creditmitra.in/",
        },
        homeLocation: {
          "@type": "Place",
          name: "Meerut, Uttar Pradesh, India"
        },
        alumniOf: [
          {
            "@type": "EducationalOrganization",
            name: "Chaudhary Charan Singh University (CCSU), Meerut"
          },
          {
            "@type": "Organization",
            name: "Harshit Infosolutions Pvt. Ltd.",
            url: "https://harshitinfosolutions.com/",
          }
        ],
        email: "mailto:prafullgoel7@gmail.com",
        telephone: process.env.NEXT_PUBLIC_OWNER_PHONE || "+91-7417319939",
        knowsLanguage: ["en", "hi"],
        sameAs: [
          "https://github.com/prafullgupt",
          "https://linkedin.com/in/prafull-gupto-958633169",
          "https://twitter.com/prafullgoel7",
          `${siteUrl}/`
        ],
        description: "Praful Gupta (प्रफुल गुप्ता) is a Senior Software Engineer & Team Leader with 8+ years of software engineering experience specializing in React Native, Android, iOS, Next.js, and FinTech & AI solutions.",
        hasOccupation: {
          "@type": "Occupation",
          name: "Senior Software Engineer & Team Leader",
          occupationalCategory: "15-1252.00 - Software Developers",
          skills: "React Native, Android Development, iOS Swift, Next.js, TypeScript, AI Solutions, Mobile App Architecture"
        },
        knowsAbout: [
          "React Native",
          "Android Development",
          "Next.js",
          "React.js",
          "Mobile Application Development",
          "Cross-Platform App Development",
          "AI Integration",
          "iOS Development",
          "Team Leadership",
          "Full Stack Web Development",
          "Kotlin",
          "Java",
          "TypeScript",
        ],
      },

      // 2. WebSite Entity
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: "Praful Gupta (प्रफुल गुप्ता) | Official Portfolio",
        alternateName: [
          "Praful Gupta Portfolio",
          "प्रफुल गुप्ता पोर्टफोलियो",
          "Praful Gupta Official Website",
          "Praful Gupta Website"
        ],
        description: "Official portfolio website of Praful Gupta (प्रफुल गुप्ता), Senior Mobile & Web Developer.",
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
        primaryImageOfPage: {
          "@id": `${siteUrl}/#profile-photo`,
        },
        image: `${siteUrl}/images/PrafulGupta.png`,
        inLanguage: ["en", "hi"],
      },

      // 4. ProfilePage Entity
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: `${siteUrl}/`,
        name: "Praful Gupta (प्रफुल गुप्ता) Profile",
        primaryImageOfPage: {
          "@id": `${siteUrl}/#profile-photo`,
        },
        image: `${siteUrl}/images/PrafulGupta.png`,
        mainEntity: {
          "@id": `${siteUrl}/#person`,
        },
        inLanguage: ["en", "hi"],
      },

      // 4. BreadcrumbList Entity (Enables Rich Breadcrumbs in Google Search)
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/#breadcrumbs`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${siteUrl}/`
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "About Praful Gupta",
            item: `${siteUrl}/#about`
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Featured Projects",
            item: `${siteUrl}/#projects`
          },
          {
            "@type": "ListItem",
            position: 4,
            name: "Technical Skills",
            item: `${siteUrl}/#skills`
          },
          {
            "@type": "ListItem",
            position: 5,
            name: "Contact Praful Gupta",
            item: `${siteUrl}/#contact`
          }
        ]
      },

      // 5. FAQPage Entity (Captures Direct Answer Boxes on Google)
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "Who is Praful Gupta (प्रफुल गुप्ता)?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Praful Gupta (प्रफुल गुप्ता) is a Senior Software Engineer at Samcint Solutions Private Limited (driving CreditMitra) with 8+ years of production experience specializing in React Native, Android (Kotlin/Java), iOS (Swift), Next.js, and FinTech & Multimodal AI solutions."
            }
          },
          {
            "@type": "Question",
            name: "What technologies and skills does Praful Gupta specialize in?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Praful Gupta specializes in cross-platform mobile development (React Native), native mobile engineering (Android Studio, iOS Xcode, Swift), modern web frameworks (Next.js 15, React.js, TypeScript), and advanced AI integrations (vision, voice, and multimodal intelligence)."
            }
          },
          {
            "@type": "Question",
            name: "How can I contact Praful Gupta for projects or engineering leadership roles?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can reach Praful Gupta directly via email at prafullgoel7@gmail.com, phone or WhatsApp at +91 7417319939, or through the contact portal on his official portfolio website: https://praful-gupta-portfolio.vercel.app/."
            }
          }
        ]
      }
    ],
  };

  return createElement("script", {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(jsonLd) },
  });
}
