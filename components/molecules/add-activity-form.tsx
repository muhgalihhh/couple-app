'use client'

import { useRef, useState, useTransition } from 'react'
import { Plus, Clock, Wallet, Loader2 } from 'lucide-react'
import { Input } from '@/components/atoms/input'
import { LocationPicker } from '@/components/molecules/location-picker'
import { addActivity } from '@/app/actions/date-plans'

export function AddActivityForm({ planId }: { planId: string }) {
  const formRef = useRef<HTMLFormElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [pending, startTransition] = useTransition()

  function onSubmit(formData: FormData) {
    startTransition(async () => {
      await addActivity(planId, formData)
      formRef.current?.reset()
      setExpanded(false)
    })
  }

  return (
    <form
      ref={formRef}
      action={onSubmit}
      className="rounded-2xl bg-surface p-3 shadow-sm"
    >
      <div className="flex items-center gap-2">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
          <Plus className="h-4 w-4" />
        </div>
        <Input
          name="title"
          placeholder="Ke mana / ngapain? (mis. Dinner di Cafe)"
          required
          minLength={1}
          maxLength={200}
          onFocus={() => setExpanded(true)}
          className="h-10 border-transparent !bg-transparent !shadow-none focus:!ring-0 focus:!border-line"
          disabled={pending}
        />
      </div>

      {expanded && (
        <div className="mt-3 animate-fade-up space-y-3 border-t border-line pt-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="relative">
              <Clock className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-soft" />
              <input
                type="time"
                name="start_time"
                disabled={pending}
                className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-2 text-sm text-ink focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
              />
            </div>
            <div className="relative">
              <Wallet className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-ink-soft" />
              <input
                type="number"
                name="cost"
                placeholder="Biaya (Rp)"
                min="0"
                step="1000"
                disabled={pending}
                className="h-10 w-full rounded-md border border-line bg-surface pl-9 pr-2 text-sm text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
              />
            </div>
          </div>

          <div className="space-y-2 rounded-2xl bg-surface-soft p-3">
            <p className="px-1 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
              Lokasi (opsional)
            </p>
            <LocationPicker />
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => {
                setExpanded(false)
                formRef.current?.reset()
              }}
              className="rounded-full px-3 py-1.5 text-xs font-medium text-ink-soft transition hover:bg-surface-sunken hover:text-ink"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-1.5 text-xs font-semibold text-on-brand shadow-sm transition hover:bg-brand-hover disabled:opacity-60"
            >
              {pending && <Loader2 className="h-3 w-3 animate-spin" />}
              Tambah
            </button>
          </div>
        </div>
      )}
    </form>
  )
}
