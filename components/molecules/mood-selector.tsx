'use client'

import { useState, useEffect } from 'react'
import { cn } from '@/lib/utils'

const moods = [
  { emoji: '😊', label: 'Senang', tone: 'from-amber-200 to-orange-200' },
  { emoji: '🥰', label: 'Cinta', tone: 'from-pink-200 to-rose-200' },
  { emoji: '😌', label: 'Damai', tone: 'from-blue-200 to-indigo-200' },
  { emoji: '🥲', label: 'Lelah', tone: 'from-purple-200 to-violet-200' },
  { emoji: '🌧️', label: 'Sedih', tone: 'from-slate-200 to-gray-200' },
]

export function MoodSelector() {
  const [selected, setSelected] = useState<number | null>(null)

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0]
    const saved = localStorage.getItem(`mood-${today}`)
    if (saved !== null) setSelected(Number(saved))
  }, [])

  function pick(i: number) {
    const today = new Date().toISOString().split('T')[0]
    if (selected === i) {
      setSelected(null)
      localStorage.removeItem(`mood-${today}`)
    } else {
      setSelected(i)
      localStorage.setItem(`mood-${today}`, String(i))
    }
  }

  return (
    <div className="rounded-[28px] bg-surface p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-ink">Hari ini, kamu...</h3>
          <p className="text-xs text-ink-soft">
            {selected !== null
              ? `Merasa ${moods[selected].label.toLowerCase()} ${moods[selected].emoji}`
              : 'Pilih perasaanmu hari ini'}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        {moods.map((m, i) => {
          const active = selected === i
          return (
            <button
              key={m.label}
              type="button"
              onClick={() => pick(i)}
              aria-label={m.label}
              aria-pressed={active}
              className={cn(
                'group flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-3 transition-all duration-200',
                active
                  ? `bg-gradient-to-br ${m.tone} scale-105 shadow-md`
                  : 'hover:bg-surface-soft'
              )}
            >
              <span
                className={cn(
                  'text-2xl transition-transform duration-200',
                  active ? 'scale-110' : 'group-hover:scale-110'
                )}
              >
                {m.emoji}
              </span>
              <span
                className={cn(
                  'text-[10px] font-medium transition-colors',
                  active ? 'text-ink' : 'text-ink-soft'
                )}
              >
                {m.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
