import type { TransactionType } from '@/lib/types/finances'

export interface Category {
  key: string
  label: string
  emoji: string
  type: TransactionType
  /** Tailwind gradient utility classes untuk bg pill */
  gradient: string
}

export const EXPENSE_CATEGORIES: Category[] = [
  {
    key: 'food',
    label: 'Makan',
    emoji: '🍽️',
    type: 'expense',
    gradient: 'from-orange-200 to-amber-200',
  },
  {
    key: 'transport',
    label: 'Transport',
    emoji: '🚗',
    type: 'expense',
    gradient: 'from-blue-200 to-indigo-200',
  },
  {
    key: 'shopping',
    label: 'Belanja',
    emoji: '🛍️',
    type: 'expense',
    gradient: 'from-pink-200 to-rose-200',
  },
  {
    key: 'entertainment',
    label: 'Hiburan',
    emoji: '🎬',
    type: 'expense',
    gradient: 'from-purple-200 to-violet-200',
  },
  {
    key: 'date',
    label: 'Kencan',
    emoji: '💕',
    type: 'expense',
    gradient: 'from-rose-200 to-pink-300',
  },
  {
    key: 'bills',
    label: 'Tagihan',
    emoji: '🧾',
    type: 'expense',
    gradient: 'from-slate-200 to-zinc-200',
  },
  {
    key: 'gift',
    label: 'Hadiah',
    emoji: '🎁',
    type: 'expense',
    gradient: 'from-fuchsia-200 to-pink-200',
  },
  {
    key: 'health',
    label: 'Kesehatan',
    emoji: '💊',
    type: 'expense',
    gradient: 'from-emerald-200 to-teal-200',
  },
  {
    key: 'other_expense',
    label: 'Lain',
    emoji: '✨',
    type: 'expense',
    gradient: 'from-stone-200 to-neutral-200',
  },
]

export const INCOME_CATEGORIES: Category[] = [
  {
    key: 'salary',
    label: 'Gaji',
    emoji: '💼',
    type: 'income',
    gradient: 'from-emerald-200 to-green-200',
  },
  {
    key: 'bonus',
    label: 'Bonus',
    emoji: '🎉',
    type: 'income',
    gradient: 'from-yellow-200 to-amber-200',
  },
  {
    key: 'side_income',
    label: 'Sampingan',
    emoji: '💡',
    type: 'income',
    gradient: 'from-cyan-200 to-blue-200',
  },
  {
    key: 'gift_in',
    label: 'Hadiah',
    emoji: '🎁',
    type: 'income',
    gradient: 'from-pink-200 to-rose-200',
  },
  {
    key: 'investment',
    label: 'Investasi',
    emoji: '📈',
    type: 'income',
    gradient: 'from-violet-200 to-purple-200',
  },
  {
    key: 'other_income',
    label: 'Lain',
    emoji: '✨',
    type: 'income',
    gradient: 'from-stone-200 to-neutral-200',
  },
]

const allByKey: Record<string, Category> = {}
;[...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES].forEach((c) => {
  allByKey[c.key] = c
})

export function getCategory(key: string): Category {
  return (
    allByKey[key] ?? {
      key,
      label: key,
      emoji: '✨',
      type: 'expense',
      gradient: 'from-stone-200 to-neutral-200',
    }
  )
}

export function categoriesFor(type: TransactionType): Category[] {
  return type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES
}
