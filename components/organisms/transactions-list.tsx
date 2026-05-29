import { TransactionRow } from '@/components/molecules/transaction-row'
import { formatIDR } from '@/lib/utils'
import type { TransactionWithOwner } from '@/lib/types/finances'

interface TransactionsListProps {
  transactions: TransactionWithOwner[]
}

export function TransactionsList({ transactions }: TransactionsListProps) {
  // Group by date (YYYY-MM-DD)
  const groups: Record<string, TransactionWithOwner[]> = {}
  for (const tx of transactions) {
    if (!groups[tx.date]) groups[tx.date] = []
    groups[tx.date].push(tx)
  }
  const sortedDates = Object.keys(groups).sort((a, b) => b.localeCompare(a))

  const todayISO = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-5">
      {sortedDates.map((date) => {
        const items = groups[date]
        const dayExpense = items
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0)
        const dayIncome = items
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0)
        const dayNet = dayIncome - dayExpense

        return (
          <section key={date}>
            <div className="mb-2 flex items-end justify-between px-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-ink-soft">
                {formatDateGroup(date, todayISO)}
              </h3>
              <span
                className={
                  dayNet >= 0
                    ? 'text-[11px] font-semibold text-success tabular-nums'
                    : 'text-[11px] font-semibold text-danger tabular-nums'
                }
              >
                {dayNet >= 0 ? '+' : ''}
                {formatIDR(dayNet)}
              </span>
            </div>
            <ul className="space-y-2">
              {items.map((tx) => (
                <li key={tx.id}>
                  <TransactionRow tx={tx} />
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}

function formatDateGroup(iso: string, todayISO: string) {
  if (iso === todayISO) return 'Hari ini'

  const date = new Date(iso + 'T00:00:00')
  const today = new Date(todayISO + 'T00:00:00')
  const diff = Math.round(
    (date.getTime() - today.getTime()) / 86400000
  )
  if (diff === -1) return 'Kemarin'

  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
