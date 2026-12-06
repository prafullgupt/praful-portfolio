"use client"

import { useState } from "react"
import { Check, Copy, Globe } from "lucide-react"

export default function SeoMetaGeneratorTool() {
  const [title, setTitle] = useState("React Native 60fps Performance Guide | Praful Gupta")
  const [description, setDescription] = useState(
    "Practical engineering patterns for building smooth 60fps React Native production apps using Reanimated 3, optimized FlatLists, and Hermes."
  )
  const [url, setUrl] = useState("https://praful-gupta-portfolio.vercel.app/blog/react-native-60fps-performance-optimization-guide")
  const [imageUrl, setImageUrl] = useState("https://praful-gupta-portfolio.vercel.app/images/PrafulGupta.png")
  const [mode, setMode] = useState<"html" | "nextjs">("nextjs")
  const [copied, setCopied] = useState(false)

  const htmlOutput = `<!-- Primary Meta Tags -->
<title>${title}</title>
<meta name="description" content="${description}" />
<link rel="canonical" href="${url}" />

<!-- Open Graph / Facebook -->
<meta property="og:type" content="article" />
<meta property="og:url" content="${url}" />
<meta property="og:title" content="${title}" />
<meta property="og:description" content="${description}" />
<meta property="og:image" content="${imageUrl}" />

<!-- Twitter / X -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${title}" />
<meta name="twitter:description" content="${description}" />
<meta name="twitter:image" content="${imageUrl}" />`

  const nextjsOutput = `import type { Metadata } from "next";

export const metadata: Metadata = {
  title: ${JSON.stringify(title)},
  description: ${JSON.stringify(description)},
  alternates: {
    canonical: ${JSON.stringify(url)},
  },
  openGraph: {
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    url: ${JSON.stringify(url)},
    type: "article",
    images: [{ url: ${JSON.stringify(imageUrl)}, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: ${JSON.stringify(title)},
    description: ${JSON.stringify(description)},
    images: [${JSON.stringify(imageUrl)}],
  },
};`

  const activeOutput = mode === "nextjs" ? nextjsOutput : htmlOutput

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activeOutput)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div className="md:col-span-2">
          <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            <span>Page Title</span>
            <span className={title.length > 60 ? "text-amber-500" : "text-emerald-500"}>
              {title.length} / 60 chars
            </span>
          </div>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div className="md:col-span-2">
          <div className="flex justify-between text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            <span>Meta Description</span>
            <span className={description.length > 160 ? "text-amber-500" : "text-emerald-500"}>
              {description.length} / 160 chars
            </span>
          </div>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            Canonical HTTPS URL
          </label>
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-1.5">
            Open Graph Image URL (1200×630)
          </label>
          <input
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
          <Globe size={13} /> Google Search Snippet Preview
        </p>
        <p className="text-xs text-emerald-700 dark:text-emerald-400 truncate mb-1">{url}</p>
        <p className="text-lg sm:text-xl font-medium text-blue-700 dark:text-blue-400 leading-snug mb-1">
          {title.slice(0, 65)}
          {title.length > 65 ? "..." : ""}
        </p>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {description.slice(0, 160)}
          {description.length > 160 ? "..." : ""}
        </p>
      </div>

      <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900 border-b border-slate-800">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setMode("nextjs")}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                mode === "nextjs" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
              }`}
            >
              Next.js Metadata
            </button>
            <button
              type="button"
              onClick={() => setMode("html")}
              className={`px-3 py-1 rounded-lg text-xs font-bold ${
                mode === "html" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-300"
              }`}
            >
              HTML &lt;meta&gt;
            </button>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200"
          >
            {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
            <span>{copied ? "Copied" : "Copy Snippet"}</span>
          </button>
        </div>
        <pre className="p-4 overflow-x-auto text-xs font-mono text-slate-200 leading-relaxed">
          <code>{activeOutput}</code>
        </pre>
      </div>
    </div>
  )
}
