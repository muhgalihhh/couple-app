'use client'

import { useState } from 'react'
import { Calendar, Lock, Users } from 'lucide-react'
import { cn } from '@/lib/utils'
import { AmountInput } from '@/components/molecules/amount-input'
import { CategoryGrid } from '@/components/molecules/category-grid'
import { TypeToggle } from '@/components/molecules/type-toggle'
import { Input } from '@/components/atoms/input'
import { Button } from '@/components/atoms/button'
import { FormField } from '@/components/molecules/form-field'
import {
  EXPENSE_CATEGORIES,
  INCOME_CATEGORIES,
} from '@/lib/constants/finance-categories'
import type { TransactionType } from '@/lib/types/finances'

interface TransactionFormProps {
  action: (formData: FormData) => Promise<void>
  initial?: {
    type?: TransactionType
    amount?: number | string
    category?: string
    description?: string | null
    date?: string
    shared?: boolean
  }
  submitLabel?: string
  hasPartner?: boolean
}

export function TransactionForm({
  action,
  initial,
  submitLabel = 'Simpan',
  hasPartner = false,
}: TransactionFormProps) {
  const [type, setType] = useState<TransactionType>(initial?.type ?? 'expense')

  const categories =
    type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  const today = new Date().toISOString().slice(0, 10)

  return (
    <form action={action} className="space-y-6">
      {/* Type toggle */}
      <TypeToggle
        defaultValue={initial?.type ?? 'expense'}
        onChange={setType}
      />

      {/* Amount (hero) */}
      <div className="rounded-3xl bg-surface p-6 shadow-sm">
        <AmountInput
          required
          defaultValue={initial?.amount}
        />
      </div>

      {/* Category grid */}
      <div className="space-y-3">
        <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
          Kategori
        </h3>
        <CategoryGrid
          key={type}
          categories={categories}
          defaultValue={
            initial?.category && categories.some((c) => c.key === initial.category)
              ? initial.category
              : undefined
          }
        />
      </div>

      {/* Detail card */}
      <div className="space-y-4 rounded-3xl bg-surface p-5 shadow-sm">
        <FormField label="Deskripsi" helper="Opsional">
          {(id) => (
            <Input
              id={id}
              name="description"
              placeholder="Contoh: Dinner di Cafe XYZ"
              maxLength={500}
              defaultValue={initial?.description ?? ''}
            />
          )}
        </FormField>

        <FormField label="Tanggal" required>
          {(id) => (
            <Input
              id={id}
              type="date"
              name="date"
              defaultValue={initial?.date ?? today}
              required
              leftIcon={<Calendar className="h-4 w-4" />}
            />
          )}
        </FormField>

        {/* Privacy toggle — only matter kalau ada partner */}
        {hasPartner && (
          <SharedToggle defaultShared={initial?.shared ?? true} />
        )}
      </div>

      <Button type="submit" size="lg" fullWidth>
        {submitLabel}
      </Button>
    </form>
  )
}

function SharedToggle({ defaultShared }: { defaultShared: boolean }) {
  const [shared, setShared] = useState(defaultShared)

  return (
    <>
      <input type="hidden" name="shared" value={shared ? 'on' : 'off'} />
      <button
        type="button"
        onClick={() => setShared((v) => !v)}
        className={cn(
          'flex w-full items-center justify-between rounded-2xl border p-3 transition',
          shared
            ? 'border-brand bg-brand-softer'
            : 'border-line bg-surface-soft'
        )}
      >
        <span className="flex items-center gap-3">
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
          <span className="text-left">
            <span className="block text-sm font-semibold text-ink">
              {shared ? 'Bisa dilihat pasangan' : 'Privat (cuma kamu)'}
            </span>
            <span className="block text-[11px] text-ink-soft">
              {shared
                ? 'Transaksi ini ikut dihitung di dompet berdua'
                : 'Pasangan gak bisa lihat transaksi ini'}
            </span>
          </span>
        </span>
        <span
          className={cn(
            'relative h-6 w-10 rounded-full transition',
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
