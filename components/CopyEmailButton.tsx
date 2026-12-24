"use client"

import { useState } from "react"
import { site } from "@/lib/content"

export default function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${site.email}`
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm text-background transition-opacity duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      aria-label={copied ? "Email copied" : `Copy email ${site.email}`}
    >
      {copied ? "Copied" : "Copy email"}
      <span aria-hidden className="font-mono text-[11px] opacity-70">
        {copied ? "✓" : "⌘C"}
      </span>
    </button>
  )
}
