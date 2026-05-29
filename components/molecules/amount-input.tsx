'use client'

import { useState, type ChangeEvent } from 'react'
import { cn } from '@/lib/utils'

interface AmountInputProps {
  name?: string
  defaultValue?: number | string
  required?: boolean
  className?: string
}

function formatGroup(value: string): string {
  // Add thousand separators "."
  return value.replace(/\B(?=(\d{3})+(?!\d))/g, '.')
}

function digitsOnly(value: string): string {
  return value.replace(/[^\d]/g, '')
}

export function AmountInput({
  name = 'amount',
  defaultValue = '',
  required = false,
  className,
}: AmountInputProps) {
  const initial = defaultValue
    ? formatGroup(digitsOnly(String(defaultValue)))
    : ''
  const [display, setDisplay] = useState(initial)

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    const raw = digitsOnly(e.target.value)
    setDisplay(raw ? formatGroup(raw) : '')
  }

  return (
    <div className={cn('relative flex items-baseline justify-center', className)}>
      <span className="mr-2 font-display text-2xl font-semibold text-ink-soft">
        Rp
      </span>
      <input
        type="text"
        inputMode="numeric"
        pattern="[0-9\.]*"
        name={name}
        value={display}
        onChange={onChange}
        placeholder="0"
        required={required}
        autoComplete="off"
        className="w-auto min-w-[120px] max-w-full bg-transparent text-center font-display text-5xl font-bold tabular-nums text-ink placeholder:text-ink-muted focus:outline-none"
        style={{ width: `${Math.max(display.length, 1) + 1}ch` }}
      />
    </div>
  )
}
