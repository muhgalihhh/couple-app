'use client'

import { useState } from 'react'
import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Category } from '@/lib/constants/finance-categories'

interface CategoryGridProps {
  categories: Category[]
  name?: string
  defaultValue?: string
  required?: boolean
}

export function CategoryGrid({
  categories,
  name = 'category',
  defaultValue,
  required = true,
}: CategoryGridProps) {
  const [selected, setSelected] = useState<string | undefined>(defaultValue)

  return (
    <>
      {/* Hidden input untuk diserve form action */}
      <input
        type="hidden"
        name={name}
        value={selected ?? ''}
        required={required}
      />

      <div className="grid grid-cols-3 gap-2">
        {categories.map((cat) => {
          const active = selected === cat.key
          return (
            <button
              key={cat.key}
              type="button"
              onClick={() => setSelected(cat.key)}
              className={cn(
                'group relative flex flex-col items-center justify-center gap-1 rounded-2xl p-3 transition-all duration-200',
                'border-2',
                active
                  ? `bg-gradient-to-br ${cat.gradient} border-brand shadow-brand scale-105`
                  : 'border-transparent bg-surface-soft hover:bg-surface-sunken hover:scale-105'
              )}
              aria-pressed={active}
            >
              <span
                className={cn(
                  'text-2xl transition-transform',
                  active ? 'scale-110' : 'group-hover:scale-110'
                )}
              >
                {cat.emoji}
              </span>
              <span className="text-[11px] font-semibold text-ink">
                {cat.label}
              </span>
              {active && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-on-brand shadow-sm">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </button>
          )
        })}
      </div>
    </>
  )
}
