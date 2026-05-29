'use client'

import { useState, useTransition } from 'react'
import {
  DndContext,
  PointerSensor,
  TouchSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { GripVertical, Check, Trash2, Wallet, Clock, MapPin } from 'lucide-react'
import { cn, formatIDR, formatTime } from '@/lib/utils'
import {
  deleteActivity,
  reorderActivities,
  toggleActivity,
} from '@/app/actions/date-plans'
import type { DatePlanActivity } from '@/lib/types/date-plans'

export function ActivitiesList({
  planId,
  initialActivities,
}: {
  planId: string
  initialActivities: DatePlanActivity[]
}) {
  const [items, setItems] = useState(initialActivities)
  const [, startTransition] = useTransition()

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(TouchSensor, {
      activationConstraint: { delay: 150, tolerance: 6 },
    }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  )

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const oldIndex = items.findIndex((i) => i.id === active.id)
    const newIndex = items.findIndex((i) => i.id === over.id)
    if (oldIndex < 0 || newIndex < 0) return

    const next = arrayMove(items, oldIndex, newIndex)
    setItems(next)
    startTransition(async () => {
      await reorderActivities(planId, next.map((a) => a.id))
    })
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-line-strong/50 bg-surface-soft/40 py-10 text-center">
        <p className="text-sm font-semibold text-ink-soft">
          Belum ada itinerary
        </p>
        <p className="max-w-xs text-xs text-ink-muted">
          Tambah jadwal pertama: jam berapa, ke mana, ngapain.
        </p>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <SortableContext
        items={items.map((i) => i.id)}
        strategy={verticalListSortingStrategy}
      >
        <ul className="space-y-2">
          {items.map((activity, idx) => (
            <SortableActivityRow
              key={activity.id}
              planId={planId}
              activity={activity}
              index={idx}
              total={items.length}
            />
          ))}
        </ul>
      </SortableContext>
    </DndContext>
  )
}

function SortableActivityRow({
  planId,
  activity,
  index,
  total,
}: {
  planId: string
  activity: DatePlanActivity
  index: number
  total: number
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: activity.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const [pending, startTransition] = useTransition()

  function onToggle() {
    startTransition(async () => {
      await toggleActivity(activity.id, planId, !activity.completed)
    })
  }

  function onDelete() {
    if (!confirm('Hapus aktivitas ini?')) return
    startTransition(async () => {
      await deleteActivity(activity.id, planId)
    })
  }

  const time = formatTime(activity.start_time)
  const hasTime = Boolean(time)
  const isLast = index === total - 1

  return (
    <li
      ref={setNodeRef}
      style={style}
      className={cn(
        'relative flex gap-2',
        isDragging && 'z-10'
      )}
    >
      {/* Timeline rail */}
      <div className="relative flex w-14 shrink-0 flex-col items-center">
        <div
          className={cn(
            'flex flex-col items-center justify-center rounded-2xl px-2 py-1.5 text-center transition',
            hasTime
              ? activity.completed
                ? 'bg-success-soft text-success'
                : 'bg-brand-soft text-brand'
              : 'bg-surface-sunken text-ink-muted'
          )}
        >
          {hasTime ? (
            <span className="text-[13px] font-bold leading-none tabular-nums">
              {time}
            </span>
          ) : (
            <Clock className="h-4 w-4" />
          )}
        </div>
        {/* Connecting line */}
        {!isLast && (
          <div className="mt-1 h-full w-px flex-1 bg-line-strong/60" />
        )}
      </div>

      {/* Card */}
      <div
        className={cn(
          'group relative flex flex-1 items-center gap-1 rounded-2xl bg-surface p-2 pl-1 shadow-xs transition',
          isDragging && 'scale-[1.02] shadow-lg ring-2 ring-brand/30',
          pending && 'opacity-60'
        )}
      >
        {/* Drag handle */}
        <button
          type="button"
          className="touch-none flex h-9 w-5 shrink-0 cursor-grab items-center justify-center text-ink-muted transition hover:text-brand active:cursor-grabbing"
          aria-label="Geser untuk pindah urutan"
          {...attributes}
          {...listeners}
        >
          <GripVertical className="h-4 w-4" />
        </button>

        {/* Checkbox */}
        <button
          type="button"
          onClick={onToggle}
          disabled={pending}
          aria-label={activity.completed ? 'Tandai belum' : 'Tandai selesai'}
          aria-pressed={activity.completed}
          className={cn(
            'flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition',
            activity.completed
              ? 'border-success bg-success text-on-brand'
              : 'border-line-strong bg-surface hover:border-brand'
          )}
        >
          {activity.completed && <Check className="h-3 w-3" strokeWidth={3} />}
        </button>

        {/* Content */}
        <div className="min-w-0 flex-1 px-2">
          <p
            className={cn(
              'truncate text-sm font-semibold leading-tight text-ink',
              activity.completed && 'text-ink-muted line-through decoration-1'
            )}
          >
            {activity.title}
          </p>
          {(activity.cost > 0 ||
            activity.duration_minutes ||
            activity.location_name ||
            activity.latitude != null) && (
            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] text-ink-soft">
              {activity.duration_minutes ? (
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {activity.duration_minutes} menit
                </span>
              ) : null}
              {activity.cost > 0 && (
                <span className="inline-flex items-center gap-1">
                  <Wallet className="h-3 w-3" />
                  {formatIDR(Number(activity.cost))}
                </span>
              )}
              {(activity.location_name || activity.latitude != null) && (
                <span
                  className={cn(
                    'inline-flex max-w-[140px] items-center gap-1 truncate',
                    activity.latitude != null && 'text-brand'
                  )}
                  title={activity.location_name ?? 'Pin lokasi tersimpan'}
                >
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {activity.location_name ?? 'Pin tersimpan'}
                  </span>
                </span>
              )}
            </div>
          )}
        </div>

        {/* Delete */}
        <button
          type="button"
          onClick={onDelete}
          disabled={pending}
          aria-label="Hapus aktivitas"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-ink-muted opacity-0 transition group-hover:opacity-100 hover:bg-danger-soft hover:text-danger"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </li>
  )
}
