'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PHOTO_FILTERS } from '@/lib/constants/photo-filters'

interface FilterPickerProps {
  /** URL preview gambar untuk thumbnail tiap filter */
  previewUrl: string
  value: string
  onChange: (key: string) => void
}

export function FilterPicker({
  previewUrl,
  value,
  onChange,
}: FilterPickerProps) {
  return (
    <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 scrollbar-none snap-x">
      {PHOTO_FILTERS.map((f) => {
        const active = value === f.key
        return (
          <button
            key={f.key}
            type="button"
            onClick={() => onChange(f.key)}
            aria-pressed={active}
            className={cn(
              'group relative shrink-0 snap-start rounded-2xl transition-all',
              active && 'scale-105'
            )}
          >
            <div
              className={cn(
                'relative h-16 w-16 overflow-hidden rounded-2xl border-2 transition-colors',
                active ? 'border-brand shadow-brand' : 'border-transparent'
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt={f.label}
                className="h-full w-full object-cover"
                style={{ filter: f.filter || undefined }}
              />
              {active && (
                <span className="absolute inset-0 flex items-center justify-center bg-brand/30 backdrop-blur-[1px]">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand text-on-brand shadow-md">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                </span>
              )}
            </div>
            <span
              className={cn(
                'mt-1.5 block text-center text-[10px] font-semibold transition-colors',
                active ? 'text-brand' : 'text-ink-soft'
              )}
            >
              {f.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
