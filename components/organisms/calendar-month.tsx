'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Clock,
  Wallet,
} from 'lucide-react'
import { cn, formatIDR, formatTime } from '@/lib/utils'
import type { DatePlanWithSummary } from '@/lib/types/date-plans'

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

const weekLabels = ['Sn', 'Sl', 'Rb', 'Km', 'Jm', 'Sb', 'Mg']

interface Activity {
  start_time?: string | null
  cost?: number
}

interface PlanWithActivities extends DatePlanWithSummary {
  activities: Array<{
    id: string
    cost: number
    completed: boolean
    start_time?: string | null
  }>
}

interface CalendarMonthProps {
  plans: PlanWithActivities[]
}

function toISO(date: Date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function CalendarMonth({ plans }: CalendarMonthProps) {
  const today = useMemo(() => new Date(), [])
  const todayISO = useMemo(() => toISO(today), [today])
  const [view, setView] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  )
  const [selectedISO, setSelectedISO] = useState<string>(todayISO)

  const plansByDate = useMemo(() => {
    const map: Record<string, PlanWithActivities[]> = {}
    for (const plan of plans) {
      if (!map[plan.date]) map[plan.date] = []
      map[plan.date].push(plan)
    }
    return map
  }, [plans])

  const days = useMemo(() => {
    const year = view.getFullYear()
    const month = view.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDayDate = new Date(year, month + 1, 0).getDate()
    // Mon=0, Sun=6
    const startOffset = (firstDay.getDay() + 6) % 7

    const cells: Array<{ date: Date; iso: string; inMonth: boolean }> = []

    // Leading days from previous month
    for (let i = startOffset; i > 0; i--) {
      const d = new Date(year, month, 1 - i)
      cells.push({ date: d, iso: toISO(d), inMonth: false })
    }

    // Current month
    for (let day = 1; day <= lastDayDate; day++) {
      const d = new Date(year, month, day)
      cells.push({ date: d, iso: toISO(d), inMonth: true })
    }

    // Trailing to complete weeks (max 6 rows = 42 cells)
    while (cells.length < 42) {
      const last = cells[cells.length - 1].date
      const d = new Date(last.getFullYear(), last.getMonth(), last.getDate() + 1)
      cells.push({ date: d, iso: toISO(d), inMonth: false })
    }

    return cells
  }, [view])

  const selectedPlans = plansByDate[selectedISO] ?? []
  const isCurrentMonth =
    view.getMonth() === today.getMonth() &&
    view.getFullYear() === today.getFullYear()

  function prev() {
    setView((d) => new Date(d.getFullYear(), d.getMonth() - 1, 1))
  }
  function next() {
    setView((d) => new Date(d.getFullYear(), d.getMonth() + 1, 1))
  }
  function jumpToday() {
    setView(new Date(today.getFullYear(), today.getMonth(), 1))
    setSelectedISO(todayISO)
  }

  return (
    <div className="space-y-4">
      {/* Calendar grid */}
      <div className="rounded-3xl bg-surface p-4 shadow-md">
        {/* Header: month nav */}
        <div className="mb-3 flex items-center justify-between">
          <button
            type="button"
            onClick={prev}
            aria-label="Bulan sebelumnya"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-soft hover:text-brand"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="text-center">
            <h3 className="font-display text-base font-bold leading-none text-ink">
              {monthNames[view.getMonth()]}
            </h3>
            <p className="mt-0.5 text-[11px] text-ink-soft">
              {view.getFullYear()}
            </p>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Bulan berikutnya"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-brand-soft hover:text-brand"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        {/* Week labels */}
        <div className="mb-1 grid grid-cols-7 gap-1">
          {weekLabels.map((label, i) => (
            <div
              key={label + i}
              className={cn(
                'py-1 text-center text-[10px] font-bold',
                i >= 5 ? 'text-brand' : 'text-ink-soft'
              )}
            >
              {label}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map(({ date, iso, inMonth }) => {
            const dayPlans = plansByDate[iso] ?? []
            const hasPlans = dayPlans.length > 0
            const isToday = iso === todayISO
            const isSelected = iso === selectedISO
            const isWeekend = date.getDay() === 0 || date.getDay() === 6

            return (
              <button
                key={iso}
                type="button"
                onClick={() => setSelectedISO(iso)}
                aria-label={iso}
                aria-pressed={isSelected}
                className={cn(
                  'relative flex aspect-square flex-col items-center justify-center rounded-xl text-sm transition-all',
                  !inMonth && 'text-ink-muted/40',
                  inMonth && !isSelected && !isToday && (isWeekend ? 'text-brand-hover' : 'text-ink'),
                  isSelected && 'bg-brand text-on-brand shadow-brand scale-105 z-10',
                  !isSelected && isToday && 'bg-brand-soft text-brand font-bold ring-1 ring-brand/30',
                  !isSelected && !isToday && hasPlans && inMonth && 'bg-brand-softer hover:bg-brand-soft',
                  !isSelected && !hasPlans && inMonth && 'hover:bg-surface-sunken'
                )}
              >
                <span className={cn(isSelected || isToday ? 'font-bold' : 'font-medium')}>
                  {date.getDate()}
                </span>

                {/* Pin indicators */}
                {hasPlans && (
                  <span className="absolute bottom-1 flex gap-0.5">
                    {dayPlans.slice(0, 3).map((p, i) => (
                      <span
                        key={p.id + i}
                        className={cn(
                          'h-1 w-1 rounded-full',
                          isSelected ? 'bg-on-brand' : 'bg-brand'
                        )}
                      />
                    ))}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {!isCurrentMonth && (
          <div className="mt-3 flex justify-center">
            <button
              type="button"
              onClick={jumpToday}
              className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-on-brand"
            >
              Hari ini
            </button>
          </div>
        )}
      </div>

      {/* Plans for selected day */}
      <div>
        <h3 className="mb-2 px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
          {formatSelectedLabel(selectedISO, todayISO)}
        </h3>

        {selectedPlans.length === 0 ? (
          <div className="rounded-3xl bg-surface-soft/70 p-6 text-center">
            <p className="text-sm text-ink-soft">
              Belum ada rencana di hari ini.
            </p>
          </div>
        ) : (
          <ul className="space-y-2">
            {selectedPlans.map((plan) => (
              <PlanRow key={plan.id} plan={plan} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

function PlanRow({ plan }: { plan: PlanWithActivities }) {
  // Cari jam paling awal dari aktivitas yang punya start_time
  const earliest = useMemo(() => {
    const times = plan.activities
      .map((a) => a.start_time)
      .filter((t): t is string => Boolean(t))
      .sort()
    return times[0] ?? null
  }, [plan.activities])

  const spent = plan.activities.reduce(
    (s, a) => s + Number(a.cost ?? 0),
    0
  )
  const activityCount = plan.activities.length

  return (
    <li>
      <Link
        href={`/date-plans/${plan.id}`}
        className="group flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        <div className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-xl bg-gradient-to-br from-brand via-brand-light to-accent text-on-brand shadow-brand">
          {earliest ? (
            <span className="text-[13px] font-bold leading-none tabular-nums">
              {formatTime(earliest)}
            </span>
          ) : (
            <Clock className="h-4 w-4" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold leading-tight text-ink">
            {plan.title}
          </p>
          <div className="mt-0.5 flex items-center gap-2 text-[11px] text-ink-soft">
            {plan.location && (
              <span className="inline-flex max-w-[120px] items-center gap-1 truncate">
                <MapPin className="h-3 w-3 shrink-0" />
                <span className="truncate">{plan.location}</span>
              </span>
            )}
            {activityCount > 0 && (
              <span>{activityCount} jadwal</span>
            )}
            {spent > 0 && (
              <span className="inline-flex items-center gap-1">
                <Wallet className="h-3 w-3" />
                {formatIDR(spent)}
              </span>
            )}
          </div>
        </div>

        <ChevronRight
          className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </Link>
    </li>
  )
}

function formatSelectedLabel(iso: string, todayISO: string) {
  if (iso === todayISO) return 'Hari ini'

  const date = new Date(iso + 'T00:00:00')
  const todayDate = new Date(todayISO + 'T00:00:00')
  const diff = Math.round((date.getTime() - todayDate.getTime()) / 86400000)

  if (diff === 1) return 'Besok'
  if (diff === -1) return 'Kemarin'

  return date.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

