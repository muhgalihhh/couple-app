import { notFound } from 'next/navigation'
import {
  Calendar,
  MapPin,
  Pencil,
  FileText,
} from 'lucide-react'
import { getDatePlan, calcSpent } from '@/lib/db/date-plans'
import { formatDateID } from '@/lib/utils'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Badge } from '@/components/atoms/badge'
import { BudgetSummary } from '@/components/molecules/budget-summary'
import { ActivitiesList } from '@/components/organisms/activities-list'
import { AddActivityForm } from '@/components/molecules/add-activity-form'
import { PlanOverviewMap } from '@/components/organisms/plan-overview-map'
import Link from 'next/link'

const statusTone = {
  planned: { label: 'Direncanakan', tone: 'brand' as const },
  in_progress: { label: 'Berlangsung', tone: 'accent' as const },
  done: { label: 'Selesai', tone: 'success' as const },
  cancelled: { label: 'Dibatalkan', tone: 'neutral' as const },
}

export default async function DatePlanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const plan = await getDatePlan(id)
  if (!plan) notFound()

  const spent = calcSpent(plan.activities)
  const status = statusTone[plan.status]

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/date-plans"
        title={plan.title}
        subtitle={formatDateID(plan.date)}
        actions={
          <Link
            href={`/date-plans/${plan.id}/edit`}
            aria-label="Edit rencana"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink-soft shadow-sm transition hover:bg-brand hover:text-on-brand hover:shadow-brand"
          >
            <Pencil className="h-4 w-4" />
          </Link>
        }
      />

      {/* Plan meta strip */}
      <section
        className="overflow-hidden rounded-3xl p-5 shadow-md animate-fade-up stagger-1"
        style={{
          background:
            'linear-gradient(135deg, #FFE0E7 0%, #FFEDD5 60%, #EDE9FE 100%)',
        }}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone={status.tone}>{status.label}</Badge>
          <Badge tone="neutral" className="!bg-on-brand/60 backdrop-blur-sm">
            <Calendar className="h-3 w-3" />
            {formatDateID(plan.date, { day: 'numeric', month: 'short' })}
          </Badge>
          {plan.location && (
            <Badge tone="neutral" className="!bg-on-brand/60 backdrop-blur-sm">
              <MapPin className="h-3 w-3" />
              {plan.location}
            </Badge>
          )}
        </div>
        {plan.notes && (
          <div className="mt-4 rounded-2xl bg-on-brand/60 px-4 py-3 backdrop-blur-sm">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
              <FileText className="h-3 w-3" /> Catatan
            </p>
            <p className="font-script text-base leading-snug text-ink">
              {plan.notes}
            </p>
          </div>
        )}
      </section>

      {/* Budget */}
      <section className="animate-fade-up stagger-2">
        <BudgetSummary budget={plan.budget} spent={spent} />
      </section>

      {/* Map overview (cuma muncul kalau ada aktivitas yg pinned) */}
      <div className="animate-fade-up stagger-2">
        <PlanOverviewMap activities={plan.activities} />
      </div>

      {/* Itinerary */}
      <section className="space-y-3 animate-fade-up stagger-3">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-xs font-bold uppercase tracking-wider text-ink-soft">
            Itinerary
          </h2>
          <span className="text-[11px] text-ink-muted">
            {plan.activities.length} jadwal · seret untuk pindah
          </span>
        </div>

        <ActivitiesList planId={plan.id} initialActivities={plan.activities} />

        <AddActivityForm planId={plan.id} />
      </section>
    </div>
  )
}
