import type { TransactionType } from '@/lib/types/finances'

export interface MonthlySummary {
  expense: number
  income: number
  balance: number
  count: number
}

export function summarize<
  T extends { type: TransactionType; amount: number },
>(transactions: T[]): MonthlySummary {
  let expense = 0
  let income = 0
  for (const t of transactions) {
    if (t.type === 'expense') expense += t.amount
    else income += t.amount
  }
  return {
    expense,
    income,
    balance: income - expense,
    count: transactions.length,
  }
}

/** ISO date string utk awal & akhir bulan dari (year, month 0-indexed) */
export function monthRange(year: number, month: number) {
  const first = new Date(year, month, 1)
  const last = new Date(year, month + 1, 0)
  const iso = (d: Date) => {
    const y = d.getFullYear()
    const m = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    return `${y}-${m}-${day}`
  }
  return { from: iso(first), to: iso(last) }
}
