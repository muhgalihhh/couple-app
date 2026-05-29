'use client'

import dynamic from 'next/dynamic'
import { Map as MapIcon } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils'
import type {
  ActivityWithCoords,
  DatePlanActivity,
} from '@/lib/types/date-plans'
import { hasCoords } from '@/lib/types/date-plans'

const PlanOverviewMapInner = dynamic(
  () => import('@/components/organisms/plan-overview-map-inner'),
  { ssr: false, loading: () => <MapSkeleton /> }
)

interface PlanOverviewMapProps {
  activities: DatePlanActivity[]
  /** Default expanded? Kalau false, mulai collapsed */
  defaultOpen?: boolean
}

export function PlanOverviewMap({
  activities,
  defaultOpen = true,
}: PlanOverviewMapProps) {
  const [open, setOpen] = useState(defaultOpen)

  const pinned = activities.filter(hasCoords) as ActivityWithCoords[]

  if (pinned.length === 0) return null

  return (
    <section className="space-y-3">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-1"
        aria-expanded={open}
      >
        <h2 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ink-soft">
          <MapIcon className="h-3 w-3" />
          Peta itinerary ({pinned.length} pin)
        </h2>
        <span className="text-[11px] font-medium text-brand">
          {open ? 'Sembunyikan' : 'Tampilkan'}
        </span>
      </button>

      {open && (
        <div className="overflow-hidden rounded-3xl bg-surface p-2 shadow-md animate-fade-in">
          <PlanOverviewMapInner activities={pinned} />
          <p className="mt-2 px-2 text-[10px] text-ink-muted">
            Pin diberi nomor sesuai urutan itinerary. Garis putus-putus = rute kunjungan.
          </p>
        </div>
      )}
    </section>
  )
}

function MapSkeleton() {
  return (
    <div className="flex h-72 w-full items-center justify-center rounded-2xl bg-surface-sunken">
      <span className="text-xs text-ink-soft">Memuat peta...</span>
    </div>
  )
}
