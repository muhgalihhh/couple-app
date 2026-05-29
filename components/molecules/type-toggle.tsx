'use client'

import { useState } from 'react'
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { TransactionType } from '@/lib/types/finances'

interface TypeToggleProps {
  name?: string
  defaultValue?: TransactionType
  onChange?: (type: TransactionType) => void
}

export function TypeToggle({
  name = 'type',
  defaultValue = 'expense',
  onChange,
}: TypeToggleProps) {
  const [value, setValue] = useState<TransactionType>(defaultValue)

  function pick(t: TransactionType) {
    setValue(t)
    onChange?.(t)
  }

  return (
    <>
      <input type="hidden" name={name} value={value} />
      <div className="inline-flex w-full gap-1 rounded-full bg-surface-soft p-1 shadow-xs">
        <Btn
          active={value === 'expense'}
          onClick={() => pick('expense')}
          icon={<ArrowUpRight className="h-3.5 w-3.5" />}
          label="Pengeluaran"
          tone="danger"
        />
        <Btn
          active={value === 'income'}
          onClick={() => pick('income')}
          icon={<ArrowDownLeft className="h-3.5 w-3.5" />}
          label="Pemasukan"
          tone="success"
        />
      </div>
    </>
  )
}

function Btn({
  active,
  onClick,
  icon,
  label,
  tone,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  tone: 'danger' | 'success'
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold transition-all',
        active
          ? tone === 'danger'
            ? 'bg-danger-soft text-danger shadow-sm'
            : 'bg-success-soft text-success shadow-sm'
          : 'text-ink-soft hover:text-ink'
      )}
    >
      {icon}
      {label}
    </button>
  )
}
