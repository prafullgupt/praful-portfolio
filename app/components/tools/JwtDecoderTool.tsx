"use client"

import { useState, useMemo } from "react"
import { AlertCircle, CheckCircle2, Clock, Copy, Check, KeyRound } from "lucide-react"

function decodeBase64Url(segment: string): string {
  const normalized = segment.replace(/-/g, "+").replace(/_/g, "/")
  const padded = normalized.padEnd(normalized.length + ((4 - (normalized.length % 4)) % 4), "=")
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

const SAMPLE_JWT =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJ1c3JfOTE3NDE3IiwibmFtZSI6IlByYWZ1bCBHdXB0YSIsInJvbGUiOiJTZW5pb3IgU29mdHdhcmUgRW5naW5lZXIiLCJpYXQiOjE3MzA0MDAwMDAsImV4cCI6MTg5MzQ1NjAwMH0.demo_signature_segment"

export default function JwtDecoderTool() {
  const [token, setToken] = useState<string>(SAMPLE_JWT)
  const [copiedPart, setCopiedPart] = useState<string>("")

  const decoded = useMemo(() => {
    const clean = token.trim()
    if (!clean) {
      return { valid: false, error: "Paste a JWT string (header.payload.signature)." }
    }
    const parts = clean.split(".")
    if (parts.length !== 3) {
      return {
        valid: false,
        error: `Expected 3 dot-separated segments, found ${parts.length}.`,
      }
    }

    try {
      const header = JSON.parse(decodeBase64Url(parts[0])) as Record<string, unknown>
      const payload = JSON.parse(decodeBase64Url(parts[1])) as Record<string, unknown>
      const nowSec = Math.floor(Date.now() / 1000)
      const exp = typeof payload.exp === "number" ? payload.exp : null
      const iat = typeof payload.iat === "number" ? payload.iat : null

      return {
        valid: true,
        header,
        payload,
        signature: parts[2],
        exp,
        iat,
        isExpired: exp !== null ? exp < nowSec : null,
      }
    } catch (err) {
      return {
        valid: false,
        error: err instanceof Error ? `Decode failed: ${err.message}` : "Malformed Base64Url JSON.",
      }
    }
  }, [token])

  const copyJson = async (label: string, obj: unknown) => {
    await navigator.clipboard.writeText(JSON.stringify(obj, null, 2))
    setCopiedPart(label)
    setTimeout(() => setCopiedPart(""), 1800)
  }

  return (
    <div className="space-y-5">
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Encoded JWT Token
          </label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setToken(SAMPLE_JWT)}
              className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
            >
              Sample Token
            </button>
            <button
              type="button"
              onClick={() => setToken("")}
              className="text-xs font-semibold text-rose-500 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>
        <textarea
          value={token}
          onChange={(e) => setToken(e.target.value)}
          rows={4}
          spellCheck={false}
          placeholder="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
          className="w-full p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 font-mono text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50 break-all"
        />
      </div>

      {!decoded.valid ? (
        <div className="flex items-center gap-2 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800/60 text-xs sm:text-sm font-semibold text-rose-700 dark:text-rose-300">
          <AlertCircle size={16} />
          <span>{decoded.error}</span>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
            {decoded.isExpired === null ? (
              <span className="inline-flex items-center gap-1.5 font-bold text-slate-600 dark:text-slate-300">
                <Clock size={14} /> No &ldquo;exp&rdquo; claim present
              </span>
            ) : decoded.isExpired ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 font-bold">
                <AlertCircle size={13} /> Token Expired ({new Date(decoded.exp! * 1000).toUTCString()})
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                <CheckCircle2 size={13} /> Active Until {new Date(decoded.exp! * 1000).toUTCString()}
              </span>
            )}
            {decoded.iat && (
              <span className="text-slate-500 dark:text-slate-400">
                Issued: {new Date(decoded.iat * 1000).toUTCString()}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                  Header (Algorithm &amp; Type)
                </span>
                <button
                  type="button"
                  onClick={() => copyJson("header", decoded.header)}
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                >
                  {copiedPart === "header" ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedPart === "header" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="text-xs font-mono text-cyan-200 overflow-x-auto">
                {JSON.stringify(decoded.header, null, 2)}
              </pre>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-100 p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-purple-400 uppercase tracking-wider">
                  Payload (Claims)
                </span>
                <button
                  type="button"
                  onClick={() => copyJson("payload", decoded.payload)}
                  className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-white"
                >
                  {copiedPart === "payload" ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedPart === "payload" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <pre className="text-xs font-mono text-purple-200 overflow-x-auto">
                {JSON.stringify(decoded.payload, null, 2)}
              </pre>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-400">
            <KeyRound size={15} className="text-amber-500 flex-shrink-0 mt-0.5" />
            <span className="break-all">
              <strong className="text-slate-800 dark:text-slate-200">Signature Segment:</strong>{" "}
              {decoded.signature} (Verification must always occur server-side against your secret or JWKS key.)
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
