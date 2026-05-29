import Link from 'next/link'
import { MapPin, Wallet, ListChecks, Heart } from 'lucide-react'
import { cn, formatIDR, daysFromNow } from '@/lib/utils'
import { Badge } from '@/components/atoms/badge'
import { OwnerChip } from '@/components/atoms/owner-chip'
import type { DatePlanWithSummary } from '@/lib/types/date-plans'

const statusTone = {
  planned: { label: 'Direncanakan', tone: 'brand' as const },
  in_progress: { label: 'Berlangsung', tone: 'accent' as const },
  done: { label: 'Selesai', tone: 'success' as const },
  cancelled: { label: 'Dibatalkan', tone: 'neutral' as const },
}

const monthShort = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agt', 'Sep', 'Okt', 'Nov', 'Des',
]

export function DatePlanCard({ plan }: { plan: DatePlanWithSummary }) {
  const dateObj = new Date(plan.date + 'T00:00:00')
  const day = dateObj.getDate()
  const month = monthShort[dateObj.getMonth()]
  const status = statusTone[plan.status]
  const diff = daysFromNow(plan.date)
  const isUpcoming = diff >= 0 && plan.status !== 'cancelled' && plan.status !== 'done'

  const spent = plan.activities.reduce((s, a) => s + Number(a.cost ?? 0), 0)
  const activityCount = plan.activities.length
  const completedCount = plan.activities.filter((a) => a.completed).length

  return (
    <Link
      href={`/date-plans/${plan.id}`}
      className="group flex gap-3 overflow-hidden rounded-3xl bg-surface p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
    >
      {/* Date tile */}
      <div
        className={cn(
          'relative flex w-20 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl text-on-brand transition group-hover:scale-105',
          isUpcoming
            ? 'bg-gradient-to-br from-brand via-brand-light to-accent shadow-brand'
            : 'bg-gradient-to-br from-ink-soft to-ink/80'
        )}
      >
        <Heart
          className="absolute -bottom-3 -right-3 h-12 w-12 text-on-brand/15"
          fill="currentColor"
          aria-hidden="true"
        />
        <span className="font-display text-3xl font-bold leading-none">
          {day}
        </span>
        <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-wider">
          {month}
        </span>
      </div>

      {/* Content */}
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-bold leading-tight text-ink">
              {plan.title}
            </h3>
          </div>

          {plan.location && (
            <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-ink-soft">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{plan.location}</span>
            </p>
          )}
        </div>

        <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px]">
          <Badge tone={status.tone} className="text-[10px]">
            {status.label}
          </Badge>
          {plan.owner_name && !plan.is_mine && (
            <OwnerChip name={plan.owner_name} avatar={plan.owner_avatar} />
          )}
          {activityCount > 0 && (
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <ListChecks className="h-3 w-3" />
              {completedCount}/{activityCount}
            </span>
          )}
          {spent > 0 && (
            <span className="inline-flex items-center gap-1 text-ink-soft">
              <Wallet className="h-3 w-3" />
              {formatIDR(spent)}
            </span>
          )}
        </div>
      </div>

      {/* Countdown badge */}
      {isUpcoming && diff <= 7 && (
        <div className="self-start">
          <span className="inline-flex flex-col items-center rounded-full bg-brand-soft px-2 py-1 text-[10px] font-bold leading-none text-brand">
            {diff === 0
              ? 'Hari ini'
              : diff === 1
                ? 'Besok'
                : `${diff} hari`}
          </span>
        </div>
      )}
    </Link>
  )
}
