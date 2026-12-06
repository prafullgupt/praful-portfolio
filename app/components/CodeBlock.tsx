"use client"

import { useState } from "react"
import { Check, Copy, Terminal } from "lucide-react"

interface CodeBlockProps {
  snippet: string
  language: string
  filename?: string
}

export default function CodeBlock({ snippet, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="my-5 rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 text-slate-100 shadow-lg">
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Terminal size={14} className="text-blue-400" />
          <span className="font-mono font-medium text-slate-300">
            {filename || language}
          </span>
          {filename && (
            <span className="px-2 py-0.5 rounded bg-slate-800 text-[10px] uppercase tracking-wider text-slate-400">
              {language}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 transition-colors"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check size={13} className="text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy size={13} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="p-4 sm:p-5 overflow-x-auto text-xs sm:text-sm leading-relaxed font-mono text-slate-200">
        <code>{snippet}</code>
      </pre>
    </div>
  )
}

