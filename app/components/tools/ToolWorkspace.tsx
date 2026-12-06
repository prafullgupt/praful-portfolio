"use client"

import JsonFormatterTool from "./JsonFormatterTool"
import JwtDecoderTool from "./JwtDecoderTool"
import DpPxConverterTool from "./DpPxConverterTool"
import SeoMetaGeneratorTool from "./SeoMetaGeneratorTool"
import RegexTesterTool from "./RegexTesterTool"
import ColorContrastTool from "./ColorContrastTool"

export default function ToolWorkspace({ slug }: { slug: string }) {
  switch (slug) {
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

