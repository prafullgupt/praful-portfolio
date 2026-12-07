// ============================================
// Bilingual Chatbot Knowledge Base & Language Matcher
// For Praful Gupta Portfolio
// ============================================
import { personalInfo } from "@/lib/data";

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
  contactUrl: string;
}

export interface ChatMessage {
  id: number;
  type: "user" | "bot";
  text: string;
  time: string;
}

export const CONTACT_INFO: ContactInfo = {
  email: personalInfo.email || "prafullgoel7@gmail.com",
  phone: personalInfo.phone || "+91 7417319939",
  location: "Meerut / Noida (Delhi NCR), India",
  contactUrl: "/contact",
};

// Common Hindi / Hinglish Words & Devanagari detection
const HINDI_PATTERNS = [
  /[\u0900-\u097F]/, // Devanagari characters
  /\b(kya|hai|hain|kaun|kahan|kaise|kitna|kitne|kitni|naam|nam|batao|bataiye|karta|karte|karti|mera|meri|mere|aap|aapka|aapki|aapke|tum|tumhara|tumhari|rehte|rehta|padhai|anubhav|kam|kaam|baat|karo|karna|mujhe|hum|ye|yeh|vo|voh|bhi|se|ko|me|mein|par|pe|namaste|namaskar|shukriya|dhanyawad)\b/i,
];

export function isHindiQuery(text: string): boolean {
  for (const pattern of HINDI_PATTERNS) {
    if (pattern.test(text)) return true;
  }
  return false;
}

interface IntentDefinition {
  patterns: RegExp[];
  en: string;
  hi: string;
}

const INTENTS: IntentDefinition[] = [
  // 1. Bot Name / Identity (CRITICAL: exact concise answer)
  {
    patterns: [
      /\b(what('?s| is) your name|who are you|your name|naam kya hai|apka naam|aapka naam|tumhara naam|kya naam hai|apna naam|naam|नाम क्या है|आपका नाम|तुम कौन हो|तुम्हारा नाम)\b/i,
    ],
    en: "My name is Praful's AI Assistant, the official virtual assistant for Praful Gupta.",
    hi: "मेरा नाम प्रफुल का AI असिस्टेंट है, मैं प्रफुल गुप्ता का आधिकारिक वर्चुअल असिस्टेंट हूँ।",
  },

  // 2. Who is Praful Gupta
  {
    patterns: [
      /\b(who is praful|about praful|praful kaun hai|praful gupta kaun hai|praful ke baare mein|praful ke bare me|प्रफुल कौन है|प्रफुल गुप्ता कौन)\b/i,
    ],
    en: "Praful Gupta is a Senior Software Engineer & Team Leader with 8+ years of experience, currently working at Samcint Solutions leading the CreditMitra project.",
    hi: "प्रफुल गुप्ता एक सीनियर सॉफ्टवेयर इंजीनियर और टीम लीडर हैं, जिन्हें 8+ वर्षों का अनुभव है और वे वर्तमान में सैमसिंट सॉल्यूशंस में क्रेडिटमित्र को लीड कर रहे हैं।",
  },

  // 3. Greetings
  {
    patterns: [
      /\b(hi|hello|hey|namaste|namaskar|good morning|good evening|good afternoon|kaise ho|kya haal hai|नमस्ते|हेलो|हाय)\b/i,
    ],
    en: "Hello! I am doing great. How can I assist you with Praful Gupta's experience, projects, or skills today?",
    hi: "नमस्ते! मैं बहुत बढ़िया हूँ। आज मैं प्रफुल गुप्ता के अनुभव, प्रोजेक्ट्स या स्किल्स के बारे में आपकी क्या मदद कर सकता हूँ?",
  },

  // 4. Current Company & Job
  {
    patterns: [
      /\b(current job|where do you work|where does he work|company name|current company|present company|kahan kaam karte|kahan job hai|company kaun si|samcint|harshit|कहाँ काम करते|कंपनी)\b/i,
    ],
    en: "Praful is currently working as a Senior Software Engineer at Samcint Solutions Private Limited (2026 - Present), leading the CreditMitra FinTech project. Previously he served as Team Leader at Harshit Infosolutions Pvt. Ltd. (2023 - 2026).",
    hi: "प्रफुल वर्तमान में Samcint Solutions Private Limited (2026 - Present) में सीनियर सॉफ्टवेयर इंजीनियर के पद पर कार्यरत हैं और CreditMitra प्रोजेक्ट को लीड कर रहे हैं। इससे पहले वे Harshit Infosolutions Pvt. Ltd. (2023 - 2026) में टीम लीडर रहे।",
  },

  // 5. Designation / Role
  {
    patterns: [
      /\b(designation|role|position|post|profile|kya post hai|kya role hai|पद क्या है|रोल क्या है)\b/i,
    ],
    en: "Praful's current designation is Senior Software Engineer (Mobile & Full Stack Developer) and Team Leader.",
    hi: "प्रफुल का वर्तमान पद सीनियर सॉफ्टवेयर इंजीनियर (Senior Software Engineer) और टीम लीडर है।",
  },

  // 6. CreditMitra App & Website
  {
    patterns: [
      /\b(creditmitra|credit mitra|personal loan app|creditmitra kya hai|what is creditmitra|क्रेडिटमित्र)\b/i,
    ],
    en: "CreditMitra is an instant personal loan FinTech platform engineered by Praful Gupta. Available on [Google Play](https://play.google.com/store/apps/details?id=com.creditmitra) and [creditmitra.in](https://www.creditmitra.in/).",
    hi: "क्रेडिटमित्र (CreditMitra) एक इंस्टेंट पर्सनल लोन फिनटेक प्लेटफॉर्म है जिसे प्रफुल गुप्ता ने लीड किया है। यह [Google Play Store](https://play.google.com/store/apps/details?id=com.creditmitra) और [creditmitra.in](https://www.creditmitra.in/) पर लाइव है।",
  },

  // 7. Experience / Years
  {
    patterns: [
      /\b(experience|how many years|total experience|kitna experience|kitne saal|anubhav|career|अनुभव)\b/i,
    ],
    en: "Praful has 8+ years of professional software development experience in React Native, Android, and Web applications.",
    hi: "प्रफुल गुप्ता के पास सॉफ्टवेयर और मोबाइल ऐप डेवलपमेंट में 8 से अधिक वर्षों (8+ Years) का अनुभव है।",
  },

  // 8. Skills / Tech Stack
  {
    patterns: [
      /\b(skills|tech stack|technologies|languages|kya aata hai|skills kya hai|स्किल्स|तकनीक)\b/i,
    ],
    en: "Praful specializes in React Native, Android (Kotlin/Java), iOS (Swift), Next.js, TypeScript, Full Stack, and AI solutions.",
    hi: "प्रफुल की मुख्य स्किल्स React Native, Android (Kotlin/Java), iOS, Next.js, TypeScript, Full Stack और AI सॉल्यूशंस हैं।",
  },

  // 9. Phone Number
  {
    patterns: [
      /\b(phone|mobile|call|contact number|phone number|number kya hai|फोन नंबर|मोबाइल नंबर)\b/i,
    ],
    en: `Praful's contact phone number is ${CONTACT_INFO.phone}.\n\n[CONTACT_BUTTON]`,
    hi: `प्रफुल का फोन नंबर ${CONTACT_INFO.phone} है।\n\n[CONTACT_BUTTON]`,
  },

  // 10. Email ID
  {
    patterns: [
      /\b(email|mail|email id|email kya hai|ईमेल)\b/i,
    ],
    en: `Praful's official email address is ${CONTACT_INFO.email}.\n\n[CONTACT_BUTTON]`,
    hi: `प्रफुल का ईमेल एड्रेस ${CONTACT_INFO.email} है।\n\n[CONTACT_BUTTON]`,
  },

  // 11. Contact Details (General)
  {
    patterns: [
      /\b(contact|reach|connect|sampark|kaise baat kare|baat karni hai|संपर्क)\b/i,
    ],
    en: `You can reach Praful via email at ${CONTACT_INFO.email} or call ${CONTACT_INFO.phone}.\n\n[CONTACT_BUTTON]`,
    hi: `आप प्रफुल से ईमेल ${CONTACT_INFO.email} या फोन ${CONTACT_INFO.phone} पर सीधे संपर्क कर सकते हैं।\n\n[CONTACT_BUTTON]`,
  },

  // 12. Location / Address
  {
    patterns: [
      /\b(location|where do you live|city|address|kahan rehte ho|kahan se ho|ghar kahan|कहाँ रहते हो|स्थान)\b/i,
    ],
    en: `Praful is based in ${CONTACT_INFO.location}.`,
    hi: `प्रफुल ${CONTACT_INFO.location} में रहते हैं।`,
  },

  // 13. Education / Degree
  {
    patterns: [
      /\b(education|degree|qualification|college|university|bca|padhai|पढ़ाई|डिग्री)\b/i,
    ],
    en: "Praful holds a Bachelor of Computer Applications (BCA) degree from CCS University, Meerut.",
    hi: "प्रफुल ने सीसीएस यूनिवर्सिटी मेरठ से बीसीए (BCA) की डिग्री पूरी की है।",
  },

  // 14. Projects List
  {
    patterns: [
      /\b(projects|apps|portfolio projects|kon kon se project|projects kya hai|प्रोजेक्ट्स)\b/i,
    ],
    en: "Praful has developed 35+ applications including CreditMitra (FinTech), Calmate AI, KetoBalanced, YogaRise, and FastBetter.",
    hi: "प्रफुल ने 35 से अधिक ऐप्स बनाए हैं, जिनमें CreditMitra (FinTech), Calmate AI, KetoBalanced, YogaRise और FastBetter प्रमुख हैं।",
  },

  // 15. Hire / Freelance
  {
    patterns: [
      /\b(hire|job offer|freelance|available|hire karna hai|kaam karoge|हायर)\b/i,
    ],
    en: `Praful is available for Senior Engineering leadership roles and consulting opportunities. Reach out at ${CONTACT_INFO.email}.\n\n[CONTACT_BUTTON]`,
    hi: `प्रफुल सीनियर इंजीनियरिंग लीडरशिप रोल्स और प्रोजेक्ट्स के लिए उपलब्ध हैं। आप सीधे ${CONTACT_INFO.email} पर संपर्क कर सकते हैं।\n\n[CONTACT_BUTTON]`,
  },

  // 16. Blog, Developer Tools, Games & Resources
  {
    patterns: [
      /\b(blog|article|guide|expo|react native setup|tools|json|jwt|regex|salary|tax|sip|gst|qr|games|car|bike|racing|ludo|chess|chase|sudoku|puzzle|resources|templates|services|cost|estimator|ब्लॉग|गाइड|गेम|टूल्स)\b/i,
    ],
    en: "Explore 15 engineering & interview guides on [Engineering Blog](/blog), 18 free finance & developer tools on [Tools Hub](/tools), 21 browser games including 3D Car & Bike Racing, Ludo, Chess, Block Puzzle & Sudoku on [Arcade](/games), free starter kits on [Resources](/resources), and our [Project Cost Estimator](/services).",
    hi: "आप [Engineering Blog](/blog) पर 15 टेक्निकल व इंटरव्यू गाइड्स, [Tools Hub](/tools) पर 18 फ्री फाइनेंस व डेवलपर टूल्स, [Arcade](/games) पर 3D Car & Bike Racing, Ludo, Chess, Block Puzzle और Sudoku समेत 21 गेम्स, [Resources](/resources) पर फ्री स्टार्टर किट्स, और [Services](/services) पर प्रोजेक्ट कॉस्ट एस्टिमेटर का उपयोग कर सकते हैं।",
  },
];

// Quick Suggestion Chips (Bilingual friendly)
export const QUICK_SUGGESTIONS: string[] = [
  "What is your name?",
  "Current job & role?",
  "CreditMitra details?",
  "Total experience?",
  "Tech skills?",
  "Contact info?",
];

// Intelligent Response Matcher with Exact Intent & Language Matching
export function findBestResponse(userMessage: string): string {
  const trimmed = userMessage.trim();
  const isHindi = isHindiQuery(trimmed);

  // Check defined intents
  for (const intent of INTENTS) {
    for (const pattern of intent.patterns) {
      if (pattern.test(trimmed)) {
        return isHindi ? intent.hi : intent.en;
      }
    }
  }

  // Exact fallback if no pattern matched
  if (isHindi) {
    return `प्रफुल गुप्ता के अनुभव, Samcint Solutions, CreditMitra, स्किल्स या संपर्क के बारे में आप कुछ भी पूछ सकते हैं। आप सीधे ${CONTACT_INFO.email} पर भी संपर्क कर सकते हैं।\n\n[CONTACT_BUTTON]`;
  }

  return `I can help you with specific information regarding Praful Gupta's experience, Samcint Solutions, CreditMitra, tech skills, or contact info. You can also reach him directly at ${CONTACT_INFO.email}.\n\n[CONTACT_BUTTON]`;
}
