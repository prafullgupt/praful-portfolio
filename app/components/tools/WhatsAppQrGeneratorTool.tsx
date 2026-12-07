"use client"

import { useMemo, useState } from "react"
import { Check, Copy, Download, ExternalLink, MessageCircle } from "lucide-react"
import { generateQrMatrix, qrMatrixToSvgString } from "@/lib/qr-svg"

export default function WhatsAppQrGeneratorTool() {
  const [countryCode, setCountryCode] = useState("91")
  const [phoneNumber, setPhoneNumber] = useState("7417319939")
  const [message, setMessage] = useState("Hi! I would like to inquire about your services.")
  const [qrColor, setQrColor] = useState("#0f172a")
  const [copiedUrl, setCopiedUrl] = useState(false)

  const waData = useMemo(() => {
    const cleanCode = countryCode.replace(/\D/g, "")
    const cleanPhone = phoneNumber.replace(/\D/g, "")
    const fullNumber = `${cleanCode}${cleanPhone}`
    const encodedMsg = encodeURIComponent(message.trim())
    const url = message.trim()
      ? `https://wa.me/${fullNumber}?text=${encodedMsg}`
      : `https://wa.me/${fullNumber}`

    const matrix = generateQrMatrix(url)
    const svgString = qrMatrixToSvgString(matrix, qrColor, "#ffffff", 4)
    const htmlSnippet = `<a href="${url}" target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>`
    return { url, svgString, htmlSnippet, version: matrix.version }
  }, [countryCode, phoneNumber, message, qrColor])

  const handleCopy = async () => {
    await navigator.clipboard.writeText(waData.url)
    setCopiedUrl(true)
    setTimeout(() => setCopiedUrl(false), 1800)
  }

  const handleDownloadSvg = () => {
    const blob = new Blob([waData.svgString], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "whatsapp-chat-qr.svg"
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                Country Code
              </label>
              <input
                type="text"
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                placeholder="91"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div className="col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                WhatsApp Number
              </label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="9876543210"
                className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
              Pre-Filled Welcome Message
            </label>
            <textarea
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hi, I saw your portfolio..."
              className="w-full p-3.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center justify-between gap-3">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300 flex items-center gap-2">
              <span>QR Foreground Color:</span>
              <input
                type="color"
                value={qrColor}
                onChange={(e) => setQrColor(e.target.value)}
                className="w-8 h-8 rounded cursor-pointer border-0 bg-transparent"
              />
            </label>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
              QR v{waData.version} • ECC Level L
            </span>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <p className="text-[11px] font-bold uppercase text-slate-400">Generated Direct Link</p>
            <p className="font-mono text-xs text-blue-600 dark:text-blue-400 break-all">
              {waData.url}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold"
              >
                {copiedUrl ? <Check size={13} /> : <Copy size={13} />}
                <span>{copiedUrl ? "Copied URL!" : "Copy Link"}</span>
              </button>
              <a
                href={waData.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold"
              >
                <MessageCircle size={13} />
                <span>Test Chat</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Scannable WhatsApp QR Code
          </p>
          <div
            className="p-3 rounded-2xl bg-white border border-slate-200 shadow-sm"
            dangerouslySetInnerHTML={{ __html: waData.svgString }}
          />
          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-xs font-bold hover:opacity-90"
          >
            <Download size={14} />
            <span>Download Crisp Vector QR (.SVG)</span>
          </button>
        </div>
      </div>
    </div>
  )
}
