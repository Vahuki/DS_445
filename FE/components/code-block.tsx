'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'

export function CodeBlock({
  code,
  language = 'bash',
  className,
}: {
  code: string
  language?: string
  className?: string
}) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div
      className={cn(
        'group relative overflow-hidden rounded-lg border border-border bg-sidebar',
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-2">
        <span className="font-mono text-xs text-sidebar-foreground/60">
          {language}
        </span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs text-sidebar-foreground/70 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-success" />
              Đã sao chép
            </>
          ) : (
            <>
              <Copy className="size-3.5" />
              Sao chép
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto p-4">
        <code className="font-mono text-[13px] leading-relaxed text-sidebar-foreground/90">
          {code}
        </code>
      </pre>
    </div>
  )
}
