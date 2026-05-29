'use client'

import { useMemo, useState } from 'react'
import { List, CalendarDays } from 'lucide-react'
import { cn, daysFromNow } from '@/lib/utils'
import { DatePlanCard } from '@/components/molecules/date-plan-card'
import { CalendarMonth } from '@/components/organisms/calendar-month'
import {
  OwnerFilterTabs,
  type OwnerScope,
} from '@/components/molecules/owner-filter-tabs'
import type { DatePlanWithSummary } from '@/lib/types/date-plans'

interface PlansViewProps {
  plans: (DatePlanWithSummary & {
    activities: Array<{
      id: string
      cost: number
      completed: boolean
      start_time?: string | null
    }>
  })[]
  partner?: {
    name: string
    avatar?: string | null
  } | null
  me?: {
    name: string
    avatar?: string | null
  }
}

export function PlansView({ plans, partner, me }: PlansViewProps) {
  const hasPartner = Boolean(partner)
  const [view, setView] = useState<'list' | 'calendar'>('list')
  const [scope, setScope] = useState<OwnerScope>('mine')

  // Filter by scope (kalau ada partner)
  const filtered = useMemo(() => {
    if (!hasPartner) return plans
    return plans.filter((p) =>
      scope === 'mine' ? p.is_mine : !p.is_mine
    )
  }, [plans, scope, hasPartner])

  const myCount = useMemo(
    () => plans.filter((p) => p.is_mine).length,
    [plans]
  )
  const partnerCount = useMemo(
    () => plans.filter((p) => !p.is_mine).length,
    [plans]
  )

  const upcoming = filtered.filter(
    (p) =>
      daysFromNow(p.date) >= 0 &&
      p.status !== 'cancelled' &&
      p.status !== 'done'
  )
  const past = filtered.filter(
    (p) =>
      daysFromNow(p.date) < 0 ||
      p.status === 'done' ||
      p.status === 'cancelled'
  )

  return (
    <div className="space-y-5">
      {/* Owner filter (cuma kalau ada partner) */}
      {hasPartner && (
        <OwnerFilterTabs
          value={scope}
          onChange={setScope}
          myCount={myCount}
          partnerCount={partnerCount}
          myAvatar={me?.avatar}
          myName={me?.name ?? 'Aku'}
          partnerAvatar={partner?.avatar}
          partnerName={partner?.name ?? 'Pasangan'}
        />
      )}

      {/* View toggle (list/calendar) */}
      <div className="inline-flex gap-1 rounded-full bg-surface-soft p-1 shadow-xs">
        <ToggleBtn
          active={view === 'list'}
          onClick={() => setView('list')}
          icon={<List className="h-3.5 w-3.5" />}
          label="Daftar"
        />
        <ToggleBtn
          active={view === 'calendar'}
          onClick={() => setView('calendar')}
          icon={<CalendarDays className="h-3.5 w-3.5" />}
          label="Kalender"
        />
      </div>

      {/* Content */}
      {filtered.length === 0 ? (
        <EmptyScope hasPartner={hasPartner} scope={scope} />
      ) : view === 'list' ? (
        <div className="space-y-6 animate-fade-in">
          {upcoming.length > 0 && (
            <section className="space-y-3">
              <SectionLabel
                title={`Mendatang (${upcoming.length})`}
                emoji="✨"
              />
              <div className="space-y-2.5">
                {upcoming.map((plan) => (
                  <DatePlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            </section>
          )}

          {past.length > 0 && (
            <section className="space-y-3">
              <SectionLabel title="Riwayat" emoji="📖" />
              <div className="space-y-2.5">
                {past.map((plan) => (
                  <DatePlanCard key={plan.id} plan={plan} />
                ))}
              </div>
            </section>
          )}
        </div>
      ) : (
        <div className="animate-fade-in">
          <CalendarMonth plans={filtered} />
        </div>
      )}
    </div>
  )
}

function EmptyScope({
  hasPartner,
  scope,
}: {
  hasPartner: boolean
  scope: OwnerScope
}) {
  return (
    <div className="rounded-3xl bg-surface p-8 text-center shadow-sm animate-fade-in">
      <p className="font-display text-base font-semibold text-ink">
        {!hasPartner
          ? 'Belum ada rencana'
          : scope === 'mine'
            ? 'Kamu belum buat rencana'
            : 'Pasangan belum buat rencana'}
      </p>
      <p className="mt-1 text-xs text-ink-soft">
        {!hasPartner || scope === 'mine'
          ? 'Tap tombol Buat di atas untuk mulai.'
          : 'Tunggu pasangan menambahkan rencana, atau buat sendiri.'}
      </p>
    </div>
  )
}

function ToggleBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all',
        active
          ? 'bg-on-brand text-brand shadow-sm'
          : 'text-ink-soft hover:text-ink'
      )}
    >
      {icon}
      {label}
    </button>
  )
}

function SectionLabel({ title, emoji }: { title: string; emoji?: string }) {
  return (
    <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
      {emoji && <span className="mr-1">{emoji}</span>}
      {title}
    </h2>
  )
}
