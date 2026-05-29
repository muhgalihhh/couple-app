'use client'

import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AlertTriangle, Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

type Tone = 'danger' | 'brand'

interface ConfirmModalProps {
  open: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  description?: ReactNode
  confirmLabel?: string
  cancelLabel?: string
  tone?: Tone
  loading?: boolean
}

const tones: Record<
  Tone,
  { iconBg: string; iconColor: string; icon: ReactNode; confirmBg: string }
> = {
  danger: {
    iconBg: 'bg-danger-soft',
    iconColor: 'text-danger',
    icon: <AlertTriangle className="h-6 w-6" />,
    confirmBg: 'bg-danger hover:opacity-90',
  },
  brand: {
    iconBg: 'bg-brand-soft',
    iconColor: 'text-brand',
    icon: <Heart className="h-6 w-6" fill="currentColor" />,
    confirmBg: 'bg-brand hover:bg-brand-hover shadow-brand',
  },
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'Konfirmasi',
  cancelLabel = 'Batal',
  tone = 'danger',
  loading = false,
}: ConfirmModalProps) {
  // Portal cuma render di client (hindari hydration mismatch)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape' && !loading) onClose()
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [open, onClose, loading])

  if (!open || !mounted) return null

  const t = tones[tone]

  // Render via portal ke <body> — keluar dari stacking context parent
  // (parent yang punya transform/backdrop-filter/perspective bisa trap fixed positioning)
  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={() => !loading && onClose()}
        aria-label="Tutup"
        className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-sm animate-fade-in"
      />

      {/* Sheet */}
      <div className="relative z-10 mx-auto w-full max-w-md animate-scale-in rounded-t-[32px] bg-surface shadow-lg sm:rounded-3xl sm:m-4">
        {/* Handle bar (mobile) */}
        <div className="flex justify-center pb-1 pt-3 sm:hidden">
          <span className="h-1 w-10 rounded-full bg-line-strong/60" />
        </div>

        <div className="px-6 pb-2 pt-2 text-center sm:pt-7">
          <div
            className={cn(
              'mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full',
              t.iconBg,
              t.iconColor
            )}
          >
            {t.icon}
          </div>

          <h2
            id="confirm-modal-title"
            className="font-display text-xl font-semibold leading-tight text-ink"
          >
            {title}
          </h2>
          {description && (
            <div className="mt-2 text-sm leading-relaxed text-ink-soft">
              {description}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-2 px-6 pb-6 pt-4">
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className={cn(
              'h-12 rounded-full font-semibold text-on-brand transition active:scale-[0.98] disabled:opacity-60',
              t.confirmBg
            )}
          >
            {loading ? 'Memproses...' : confirmLabel}
          </button>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="h-12 rounded-full font-medium text-ink-soft transition hover:bg-surface-sunken disabled:opacity-60"
          >
            {cancelLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  )
}
