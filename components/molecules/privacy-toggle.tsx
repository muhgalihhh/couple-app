'use client'

import { useState } from 'react'
import { Users, Lock } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PrivacyToggleProps {
  name?: string
  defaultShared?: boolean
  sharedLabel?: string
  privateLabel?: string
  sharedDescription?: string
  privateDescription?: string
}

export function PrivacyToggle({
  name = 'shared',
  defaultShared = true,
  sharedLabel = 'Bisa dilihat pasangan',
  privateLabel = 'Privat (cuma kamu)',
  sharedDescription = 'Pasangan ikut bisa lihat & filter dari sisi mereka',
  privateDescription = 'Cuma akun kamu yang bisa lihat',
}: PrivacyToggleProps) {
  const [shared, setShared] = useState(defaultShared)

  return (
    <>
      <input type="hidden" name={name} value={shared ? 'on' : 'off'} />
      <button
        type="button"
        onClick={() => setShared((v) => !v)}
        className={cn(
          'flex w-full items-center justify-between rounded-2xl border p-3 transition',
          shared
            ? 'border-brand bg-brand-softer'
            : 'border-line bg-surface-soft'
        )}
        aria-pressed={shared}
      >
        <span className="flex items-center gap-3 text-left">
          <span
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-xl transition',
              shared
                ? 'bg-brand text-on-brand shadow-brand'
                : 'bg-surface-sunken text-ink-soft'
            )}
          >
            {shared ? <Users className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
          </span>
          <span>
            <span className="block text-sm font-semibold text-ink">
              {shared ? sharedLabel : privateLabel}
            </span>
            <span className="block text-[11px] text-ink-soft">
              {shared ? sharedDescription : privateDescription}
            </span>
          </span>
        </span>
        <span
          className={cn(
            'relative h-6 w-10 shrink-0 rounded-full transition',
            shared ? 'bg-brand' : 'bg-line-strong'
          )}
        >
          <span
            className={cn(
              'absolute top-0.5 h-5 w-5 rounded-full bg-on-brand shadow transition-all',
              shared ? 'left-[18px]' : 'left-0.5'
            )}
          />
        </span>
      </button>
    </>
  )
}
