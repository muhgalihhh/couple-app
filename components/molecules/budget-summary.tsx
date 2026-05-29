import { cn, formatIDR } from '@/lib/utils'

interface BudgetSummaryProps {
  budget: number | null
  spent: number
  className?: string
}

export function BudgetSummary({ budget, spent, className }: BudgetSummaryProps) {
  const hasBudget = budget != null && budget > 0
  const pct = hasBudget ? Math.min((spent / budget) * 100, 100) : 0
  const over = hasBudget ? spent > budget : false
  const remaining = hasBudget ? Math.max(budget - spent, 0) : 0

  return (
    <div
      className={cn(
        'rounded-3xl bg-surface p-5 shadow-sm',
        className
      )}
    >
      <div className="flex items-baseline justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
            Pengeluaran
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-ink">
            {formatIDR(spent)}
          </p>
        </div>
        <div className="text-right">
          {hasBudget ? (
            <>
              <p className="text-[11px] text-ink-soft">
                {over ? 'Melebihi budget' : 'Sisa budget'}
              </p>
              <p
                className={cn(
                  'text-sm font-bold',
                  over ? 'text-danger' : 'text-success'
                )}
              >
                {over ? `+${formatIDR(spent - budget)}` : formatIDR(remaining)}
              </p>
            </>
          ) : (
            <p className="text-[11px] text-ink-muted">Belum ada budget</p>
          )}
        </div>
      </div>

      {hasBudget && (
        <div className="mt-3">
          <div className="relative h-2 overflow-hidden rounded-full bg-surface-sunken">
            <div
              className={cn(
                'absolute inset-y-0 left-0 rounded-full transition-all duration-500',
                over
                  ? 'bg-gradient-to-r from-accent to-danger'
                  : 'bg-gradient-to-r from-brand to-brand-light'
              )}
              style={{ width: `${pct}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-ink-soft">
            dari {formatIDR(budget)} ({pct.toFixed(0)}%)
          </p>
        </div>
      )}
    </div>
  )
}
