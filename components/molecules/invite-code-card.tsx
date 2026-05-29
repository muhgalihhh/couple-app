'use client'

import { useState } from 'react'
import { Copy, Check, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export function InviteCodeCard({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore
    }
  }

  async function share() {
    if (typeof navigator.share !== 'function') {
      copy()
      return
    }
    try {
      await navigator.share({
        title: 'couple. — kode pasangan',
        text: `Hai sayang, ini kode untuk menghubungkan akun kita di couple.: ${code}`,
      })
    } catch {
      // user cancel — biarkan
    }
  }

  return (
    <div
      className="relative overflow-hidden rounded-3xl p-6 shadow-md"
      style={{
        background:
          'linear-gradient(135deg, #FFE0E7 0%, #FFEDD5 60%, #EDE9FE 100%)',
      }}
    >
      <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
        ✦ Kode invite kamu
      </p>
      <div className="mt-3 rounded-2xl bg-on-brand/70 px-4 py-5 text-center backdrop-blur-sm">
        <p
          className="font-display text-4xl font-bold tracking-[0.2em] text-ink tabular-nums select-all"
          aria-label="Kode invite"
        >
          {code}
        </p>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={copy}
          className={cn(
            'inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold shadow-sm transition active:scale-95',
            copied
              ? 'bg-success text-on-brand'
              : 'bg-on-brand text-ink hover:bg-brand hover:text-on-brand'
          )}
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? 'Tersalin' : 'Salin'}
        </button>
        <button
          type="button"
          onClick={share}
          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
        >
          <Share2 className="h-3.5 w-3.5" />
          Bagikan
        </button>
      </div>
    </div>
  )
}
