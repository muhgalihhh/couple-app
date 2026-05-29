import { notFound } from 'next/navigation'
import {
  Calendar,
  MapPin,
  Wallet,
  FileText,
  AlertCircle,
} from 'lucide-react'
import { getDatePlan } from '@/lib/db/date-plans'
import { updateDatePlan } from '@/app/actions/date-plans'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Input } from '@/components/atoms/input'
import { FormField } from '@/components/molecules/form-field'
import { Button } from '@/components/atoms/button'
import { DeletePlanButton } from '@/components/molecules/delete-plan-button'

const statusOptions = [
  { value: 'planned', label: 'Direncanakan' },
  { value: 'in_progress', label: 'Berlangsung' },
  { value: 'done', label: 'Selesai' },
  { value: 'cancelled', label: 'Dibatalkan' },
]

export default async function EditDatePlanPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { id } = await params
  const { error } = await searchParams
  const plan = await getDatePlan(id)
  if (!plan) notFound()

  const update = updateDatePlan.bind(null, id)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back={`/date-plans/${id}`}
        title="Edit rencana"
        subtitle={plan.title}
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/15 bg-danger-soft px-4 py-3 text-sm text-danger animate-fade-up"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <form action={update} className="space-y-4">
        <div className="space-y-4 rounded-3xl bg-surface p-5 shadow-sm">
          <FormField label="Judul" required>
            {(id) => (
              <Input
                id={id}
                name="title"
                defaultValue={plan.title}
                required
                minLength={1}
                maxLength={200}
              />
            )}
          </FormField>

          <FormField label="Tanggal" required>
            {(id) => (
              <Input
                id={id}
                type="date"
                name="date"
                defaultValue={plan.date}
                required
                leftIcon={<Calendar className="h-4 w-4" />}
              />
            )}
          </FormField>

          <FormField label="Lokasi" helper="Opsional">
            {(id) => (
              <Input
                id={id}
                name="location"
                defaultValue={plan.location ?? ''}
                maxLength={200}
                leftIcon={<MapPin className="h-4 w-4" />}
              />
            )}
          </FormField>

          <FormField label="Budget" helper="Opsional, dalam Rupiah">
            {(id) => (
              <Input
                id={id}
                type="number"
                name="budget"
                defaultValue={plan.budget ?? ''}
                min="0"
                step="10000"
                leftIcon={<Wallet className="h-4 w-4" />}
              />
            )}
          </FormField>

          <FormField label="Status">
            {(id) => (
              <select
                id={id}
                name="status"
                defaultValue={plan.status}
                className="h-13 w-full rounded-md border border-line bg-surface px-4 text-sm text-ink focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
              >
                {statusOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField label="Catatan">
            {(id) => (
              <div className="relative">
                <FileText className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-ink-soft" />
                <textarea
                  id={id}
                  name="notes"
                  rows={3}
                  defaultValue={plan.notes ?? ''}
                  className="w-full rounded-md border border-line bg-surface pl-11 pr-3.5 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
                />
              </div>
            )}
          </FormField>
        </div>

        <Button type="submit" size="lg" fullWidth>
          Simpan perubahan
        </Button>
      </form>

      <div className="pt-2">
        <DeletePlanButton planId={id} />
      </div>
    </div>
  )
}
