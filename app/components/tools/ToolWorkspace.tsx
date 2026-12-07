"use client"

import SalaryTaxCalculatorTool from "./SalaryTaxCalculatorTool"
import SipWealthCalculatorTool from "./SipWealthCalculatorTool"
import LoanPrepaymentFoirTool from "./LoanPrepaymentFoirTool"
import GstInvoiceGeneratorTool from "./GstInvoiceGeneratorTool"
import PlayStorePrivacyGeneratorTool from "./PlayStorePrivacyGeneratorTool"
import JsonToTypesConverterTool from "./JsonToTypesConverterTool"
import WhatsAppQrGeneratorTool from "./WhatsAppQrGeneratorTool"
import AiPromptCursorBuilderTool from "./AiPromptCursorBuilderTool"
import ReleaseChecklistTool from "./ReleaseChecklistTool"
import ExpoConfigGeneratorTool from "./ExpoConfigGeneratorTool"
import LoanEmiCalculatorTool from "./LoanEmiCalculatorTool"
import Base64UrlUuidTool from "./Base64UrlUuidTool"
import JsonFormatterTool from "./JsonFormatterTool"
import JwtDecoderTool from "./JwtDecoderTool"
import DpPxConverterTool from "./DpPxConverterTool"
import SeoMetaGeneratorTool from "./SeoMetaGeneratorTool"
import RegexTesterTool from "./RegexTesterTool"
import ColorContrastTool from "./ColorContrastTool"

export default function ToolWorkspace({ slug }: { slug: string }) {
  switch (slug) {
    case "in-hand-salary-tax-calculator-india":
      return <SalaryTaxCalculatorTool />
    case "sip-mutual-fund-wealth-calculator":
      return <SipWealthCalculatorTool />
    case "loan-prepayment-foir-calculator":
      return <LoanPrepaymentFoirTool />
    case "gst-freelance-invoice-generator":
      return <GstInvoiceGeneratorTool />
    case "play-store-privacy-policy-generator":
      return <PlayStorePrivacyGeneratorTool />
    case "json-to-typescript-kotlin-converter":
      return <JsonToTypesConverterTool />
    case "whatsapp-link-qr-generator":
      return <WhatsAppQrGeneratorTool />
    case "ai-prompt-cursor-rules-builder":
      return <AiPromptCursorBuilderTool />
    case "app-store-release-checklist-tool":
      return <ReleaseChecklistTool />
    case "react-native-expo-config-generator":
      return <ExpoConfigGeneratorTool />
    case "fintech-loan-emi-calculator":
      return <LoanEmiCalculatorTool />
    case "base64-url-uuid-toolkit":
      return <Base64UrlUuidTool />
    case "json-formatter-validator":
      return <JsonFormatterTool />
    case "jwt-decoder-inspector":
      return <JwtDecoderTool />
    case "dp-px-responsive-unit-converter":
      return <DpPxConverterTool />
    case "seo-meta-opengraph-generator":
      return <SeoMetaGeneratorTool />
    case "regex-tester-cheat-sheet":
      return <RegexTesterTool />
    case "wcag-color-contrast-tailwind-checker":
      return <ColorContrastTool />
    default:
      return null
  }
}
