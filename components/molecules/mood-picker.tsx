'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'
import { NOTE_MOODS } from '@/lib/constants/note-moods'
import type { NoteMood } from '@/lib/types/love-notes'

interface MoodPickerProps {
  name?: string
  defaultValue?: NoteMood | null
}

export function MoodPicker({
  name = 'mood',
  defaultValue,
}: MoodPickerProps) {
  const [selected, setSelected] = useState<NoteMood | null>(
    defaultValue ?? null
  )

  function pick(mood: NoteMood) {
    setSelected((curr) => (curr === mood ? null : mood))
  }

  return (
    <>
      <input type="hidden" name={name} value={selected ?? ''} />
      <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
        {NOTE_MOODS.map((mood) => {
          const active = selected === mood.key
          return (
            <button
              key={mood.key}
              type="button"
              onClick={() => pick(mood.key)}
              aria-pressed={active}
              className={cn(
                'group flex flex-col items-center gap-1 rounded-2xl p-2.5 transition-all duration-200',
                'border-2',
                active
                  ? `bg-gradient-to-br ${mood.cardBg} border-brand shadow-brand scale-105`
                  : 'border-transparent bg-surface-soft hover:scale-105'
              )}
            >
              <span
                className={cn(
                  'text-2xl transition-transform',
                  active ? 'scale-110' : 'group-hover:scale-110'
                )}
              >
                {mood.emoji}
              </span>
              <span className="text-[10px] font-semibold text-ink">
                {mood.label}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}
