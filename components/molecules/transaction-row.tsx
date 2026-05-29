import Link from 'next/link'
import { cn, formatIDR } from '@/lib/utils'
import { getCategory } from '@/lib/constants/finance-categories'
import type { TransactionWithOwner } from '@/lib/types/finances'

export function TransactionRow({ tx }: { tx: TransactionWithOwner }) {
  const cat = getCategory(tx.category)
  const isExpense = tx.type === 'expense'

  return (
    <Link
      href={`/finances/${tx.id}/edit`}
      className="group flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Category icon */}
      <div
        className={cn(
          'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl bg-gradient-to-br shadow-sm transition group-hover:scale-105',
          cat.gradient
        )}
      >
        {cat.emoji}
      </div>

      {/* Title + meta */}
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-tight text-ink">
          {tx.description || cat.label}
        </p>
        <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink-soft">
          <span>{cat.label}</span>
          {tx.owner_name && !tx.is_mine && (
            <>
              <span>·</span>
              <OwnerChip name={tx.owner_name} avatar={tx.owner_avatar} />
            </>
          )}
          {!tx.shared && (
            <>
              <span>·</span>
              <span className="text-ink-muted">privat</span>
            </>
          )}
        </div>
      </div>

      {/* Amount */}
      <div className="text-right">
        <p
          className={cn(
            'text-sm font-bold tabular-nums',
            isExpense ? 'text-danger' : 'text-success'
          )}
        >
          {isExpense ? '−' : '+'}
          {formatIDR(tx.amount).replace('Rp', '').trim()}
        </p>
        <p className="text-[10px] text-ink-muted">Rp</p>
      </div>
    </Link>
  )
}

function OwnerChip({
  name,
  avatar,
}: {
  name: string
  avatar?: string | null
}) {
  return (
    <span className="inline-flex items-center gap-1">
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={name}
          className="h-3 w-3 rounded-full border border-line object-cover"
        />
      ) : (
        <span className="flex h-3 w-3 items-center justify-center rounded-full bg-lavender text-[8px] font-bold text-on-brand">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      {name}
    </span>
  )
}
