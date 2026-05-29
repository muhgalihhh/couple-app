import { ArrowDownLeft, ArrowUpRight, Sparkles } from 'lucide-react'
import { cn, formatIDR } from '@/lib/utils'
import type { MonthlySummary as Summary } from '@/lib/db/finances'

interface MonthlySummaryProps {
  monthLabel: string
  summary: Summary
}

export function MonthlySummary({ monthLabel, summary }: MonthlySummaryProps) {
  const negative = summary.balance < 0

  return (
    <section
      className="relative overflow-hidden rounded-[32px] p-6 shadow-brand-lg animate-fade-up stagger-1"
      style={{
        background: `
          radial-gradient(ellipse at top right, #FFD4DD 0%, transparent 60%),
          radial-gradient(ellipse at bottom left, #DCFCE7 0%, transparent 60%),
          linear-gradient(135deg, #FFE0E7 0%, #FFF5F7 50%, #EDE9FE 100%)
        `,
      }}
    >
      {/* Decorative */}
      <Sparkles
        className="pointer-events-none absolute right-6 top-6 h-4 w-4 text-brand/40 animate-pulse-soft"
        aria-hidden="true"
      />

      {/* Month label */}
      <div className="inline-flex items-center gap-1.5 rounded-full bg-on-brand/70 px-3 py-1 text-[11px] font-medium text-ink-soft backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-soft" />
        {monthLabel}
      </div>

      {/* Hero number */}
      <div className="mt-4 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
          Pengeluaran
        </p>
        <p className="mt-1 font-display text-5xl font-bold leading-none tracking-tight text-ink">
          {formatIDR(summary.expense)}
        </p>
        <p className="mt-2 text-xs text-ink-soft">
          {summary.count > 0
            ? `dari ${summary.count} transaksi`
            : 'Belum ada transaksi bulan ini'}
        </p>
      </div>

      {/* Breakdown */}
      <div className="mt-5 grid grid-cols-2 gap-2">
        <BreakdownCard
          icon={<ArrowUpRight className="h-3.5 w-3.5" />}
          label="Pengeluaran"
          amount={summary.expense}
          tone="danger"
        />
        <BreakdownCard
          icon={<ArrowDownLeft className="h-3.5 w-3.5" />}
          label="Pemasukan"
          amount={summary.income}
          tone="success"
        />
      </div>

      {/* Balance */}
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-on-brand/60 px-4 py-2.5 backdrop-blur-sm">
        <span className="text-xs font-medium text-ink-soft">Sisa bulan ini</span>
        <span
          className={cn(
            'text-sm font-bold tabular-nums',
            negative ? 'text-danger' : 'text-success'
          )}
        >
          {negative ? '' : '+'}
          {formatIDR(summary.balance)}
        </span>
      </div>
    </section>
  )
}

function BreakdownCard({
  icon,
  label,
  amount,
  tone,
}: {
  icon: React.ReactNode
  label: string
  amount: number
  tone: 'danger' | 'success'
}) {
  const toneCls =
    tone === 'danger'
      ? 'text-danger bg-danger-soft'
      : 'text-success bg-success-soft'

  return (
    <div className="rounded-2xl bg-on-brand/70 p-3 backdrop-blur-sm">
      <div className="flex items-center gap-1.5">
        <span
          className={cn(
            'flex h-6 w-6 items-center justify-center rounded-full',
            toneCls
          )}
        >
          {icon}
        </span>
        <span className="text-[11px] font-medium text-ink-soft">{label}</span>
      </div>
      <p className="mt-1.5 text-sm font-bold tabular-nums text-ink">
        {formatIDR(amount)}
      </p>
    </div>
  )
}
