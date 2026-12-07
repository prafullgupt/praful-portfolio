"use client"

import { useMemo, useState } from "react"
import { Plus, Printer, Trash2 } from "lucide-react"

interface InvoiceLineItem {
  id: number
  description: string
  qty: number
  rate: number
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export default function GstInvoiceGeneratorTool() {
  const [sellerName, setSellerName] = useState("Praful Gupta Engineering Studio")
  const [sellerGstin, setSellerGstin] = useState("09ABCDE1234F1Z5")
  const [clientName, setClientName] = useState("Acme Digital Solutions Pvt. Ltd.")
  const [clientGstin, setClientGstin] = useState("07ZYXWV9876K1Z2")
  const [invoiceNumber, setInvoiceNumber] = useState("INV-2026-042")
  const [currency, setCurrency] = useState<"INR" | "USD">("INR")
  const [taxMode, setTaxMode] = useState<"cgst_sgst" | "igst" | "none">("cgst_sgst")
  const [gstRate, setGstRate] = useState<number>(18)
  const [items, setItems] = useState<InvoiceLineItem[]>([
    { id: 1, description: "React Native Mobile App Architecture & Build", qty: 40, rate: 1800 },
    { id: 2, description: "Play Store Release & Crashlytics Setup", qty: 1, rate: 15000 },
  ])

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount)

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + (item.qty || 0) * (item.rate || 0), 0)
    const rate = taxMode === "none" ? 0 : Math.max(0, gstRate || 0)
    const taxAmount = (subtotal * rate) / 100
    const grandTotal = subtotal + taxAmount
    return { subtotal, taxAmount, grandTotal, rate }
  }, [items, taxMode, gstRate])

  const addItem = () => {
    setItems((prev) => [
      ...prev,
      { id: Date.now(), description: "Consulting / Development Milestone", qty: 1, rate: 10000 },
    ])
  }

  const updateItem = (id: number, field: keyof Omit<InvoiceLineItem, "id">, val: string | number) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: val } : item))
    )
  }

  const removeItem = (id: number) => {
    if (items.length <= 1) return
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const handlePrintPdf = () => {
    const printWin = window.open("", "_blank", "width=850,height=900")
    if (!printWin) return
    const rowsHtml = items
      .map(
        (it) => `
        <tr>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${escapeHtml(it.description)}</td>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${it.qty}</td>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;">${formatMoney(it.rate)}</td>
          <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">${formatMoney(it.qty * it.rate)}</td>
        </tr>`
      )
      .join("")

    printWin.document.write(`
      <!doctype html>
      <html>
        <head><title>${escapeHtml(invoiceNumber)}</title></head>
        <body style="font-family:system-ui,-apple-system,sans-serif;padding:40px;color:#0f172a;max-width:780px;margin:auto;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #0f172a;padding-bottom:20px;margin-bottom:24px;">
            <div>
              <h1 style="margin:0;font-size:24px;">TAX INVOICE</h1>
              <p style="margin:6px 0 0;font-size:13px;color:#475569;">Invoice #: <strong>${escapeHtml(invoiceNumber)}</strong></p>
              <p style="margin:4px 0 0;font-size:13px;color:#475569;">Date: ${new Date().toLocaleDateString("en-IN")}</p>
            </div>
            <div style="text-align:right;">
              <p style="margin:0;font-weight:800;font-size:16px;">${escapeHtml(sellerName)}</p>
              <p style="margin:4px 0 0;font-size:12px;color:#475569;">GSTIN: ${escapeHtml(sellerGstin || "N/A")}</p>
            </div>
          </div>
          <div style="margin-bottom:24px;padding:14px;background:#f8fafc;border-radius:8px;">
            <p style="margin:0;font-size:11px;text-transform:uppercase;color:#64748b;font-weight:700;">Billed To</p>
            <p style="margin:4px 0 0;font-size:15px;font-weight:700;">${escapeHtml(clientName)}</p>
            <p style="margin:2px 0 0;font-size:12px;color:#475569;">Client GSTIN: ${escapeHtml(clientGstin || "N/A")}</p>
          </div>
          <table style="width:100%;border-collapse:collapse;font-size:13px;margin-bottom:24px;">
            <thead>
              <tr style="background:#f1f5f9;text-align:left;">
                <th style="padding:10px;">Description</th>
                <th style="padding:10px;text-align:right;">Qty/Hrs</th>
                <th style="padding:10px;text-align:right;">Rate</th>
                <th style="padding:10px;text-align:right;">Amount</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          <div style="margin-left:auto;width:280px;font-size:13px;">
            <div style="display:flex;justify-content:space-between;padding:6px 0;">
              <span>Subtotal</span><strong>${formatMoney(totals.subtotal)}</strong>
            </div>
            ${
              taxMode === "cgst_sgst"
                ? `<div style="display:flex;justify-content:space-between;padding:6px 0;"><span>CGST (${totals.rate / 2}%)</span><span>${formatMoney(totals.taxAmount / 2)}</span></div>
                   <div style="display:flex;justify-content:space-between;padding:6px 0;"><span>SGST (${totals.rate / 2}%)</span><span>${formatMoney(totals.taxAmount / 2)}</span></div>`
                : taxMode === "igst"
                  ? `<div style="display:flex;justify-content:space-between;padding:6px 0;"><span>IGST (${totals.rate}%)</span><span>${formatMoney(totals.taxAmount)}</span></div>`
                  : ""
            }
            <div style="display:flex;justify-content:space-between;padding:10px 0;border-top:2px solid #0f172a;font-size:16px;font-weight:800;">
              <span>Grand Total</span><span>${formatMoney(totals.grandTotal)}</span>
            </div>
          </div>
        </body>
      </html>
    `)
    printWin.document.close()
    printWin.focus()
    printWin.print()
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Your Name / Studio
          </label>
          <input
            type="text"
            value={sellerName}
            onChange={(e) => setSellerName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Your GSTIN (Optional)
          </label>
          <input
            type="text"
            value={sellerGstin}
            onChange={(e) => setSellerGstin(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Invoice #
          </label>
          <input
            type="text"
            value={invoiceNumber}
            onChange={(e) => setInvoiceNumber(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Client Name
          </label>
          <input
            type="text"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-semibold text-slate-900 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
            Client GSTIN (Optional)
          </label>
          <input
            type="text"
            value={clientGstin}
            onChange={(e) => setClientGstin(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-mono text-slate-900 dark:text-white"
          />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              Curr.
            </label>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value as "INR" | "USD")}
              className="w-full px-2 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="INR">INR</option>
              <option value="USD">USD</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              GST Mode
            </label>
            <select
              value={taxMode}
              onChange={(e) => setTaxMode(e.target.value as "cgst_sgst" | "igst" | "none")}
              className="w-full px-2 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            >
              <option value="cgst_sgst">CGST+SGST</option>
              <option value="igst">IGST</option>
              <option value="none">No Tax</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1">
              GST %
            </label>
            <input
              type="number"
              min={0}
              max={28}
              value={gstRate}
              disabled={taxMode === "none"}
              onChange={(e) => setGstRate(Number(e.target.value))}
              className="w-full px-2.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </div>

      {/* Line Items */}
      <div className="space-y-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800"
          >
            <input
              type="text"
              value={item.description}
              onChange={(e) => updateItem(item.id, "description", e.target.value)}
              placeholder="Service or deliverable description"
              className="sm:col-span-6 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm text-slate-900 dark:text-white"
            />
            <input
              type="number"
              min={1}
              value={item.qty}
              onChange={(e) => updateItem(item.id, "qty", Number(e.target.value))}
              placeholder="Qty/Hrs"
              className="sm:col-span-2 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-900 dark:text-white"
            />
            <input
              type="number"
              min={0}
              value={item.rate}
              onChange={(e) => updateItem(item.id, "rate", Number(e.target.value))}
              placeholder="Rate"
              className="sm:col-span-3 px-3 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm font-bold text-slate-900 dark:text-white"
            />
            <button
              type="button"
              onClick={() => removeItem(item.id)}
              className="sm:col-span-1 p-2 rounded-xl text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 flex justify-center"
              aria-label="Remove item"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={addItem}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-950/60 text-xs font-bold text-slate-800 dark:text-slate-200"
          >
            <Plus size={14} /> Add Line Item
          </button>

          <button
            type="button"
            onClick={handlePrintPdf}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs sm:text-sm font-bold shadow-md hover:opacity-95"
          >
            <Printer size={15} /> Print / Save as PDF Invoice
          </button>
        </div>
      </div>

      {/* Live Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">Subtotal</p>
          <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-1">
            {formatMoney(totals.subtotal)}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-400">
            GST ({totals.rate}%)
          </p>
          <p className="text-xl font-extrabold text-amber-600 dark:text-amber-400 mt-1">
            {formatMoney(totals.taxAmount)}
          </p>
        </div>
        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow">
          <p className="text-xs font-bold uppercase text-blue-100">Grand Total</p>
          <p className="text-2xl font-extrabold mt-1">{formatMoney(totals.grandTotal)}</p>
        </div>
      </div>
    </div>
  )
}
