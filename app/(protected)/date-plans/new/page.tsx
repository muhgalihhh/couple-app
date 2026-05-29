import { Calendar, MapPin, Wallet, FileText, AlertCircle } from 'lucide-react'
import { createDatePlan } from '@/app/actions/date-plans'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Input } from '@/components/atoms/input'
import { FormField } from '@/components/molecules/form-field'
import { Button } from '@/components/atoms/button'

export default async function NewDatePlanPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/date-plans"
        title="Rencana baru"
        subtitle="Susun kencan istimewa kalian"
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

      <form action={createDatePlan} className="space-y-4">
        <div className="rounded-3xl bg-surface p-5 shadow-sm space-y-4">
          <FormField label="Judul" required>
            {(id) => (
              <Input
                id={id}
                name="title"
                placeholder="Contoh: Dinner di pantai"
                required
                minLength={1}
                maxLength={200}
                autoFocus
              />
            )}
          </FormField>

          <FormField label="Tanggal" required>
            {(id) => (
              <Input
                id={id}
                type="date"
                name="date"
                defaultValue={today}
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
                placeholder="Tempat kencan"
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
                placeholder="500000"
                min="0"
                step="10000"
                leftIcon={<Wallet className="h-4 w-4" />}
              />
            )}
          </FormField>

          <FormField label="Catatan" helper="Ide, ekspektasi, atau hal penting">
            {(id) => (
              <div className="relative">
                <FileText className="pointer-events-none absolute left-4 top-3.5 h-4 w-4 text-ink-soft" />
                <textarea
                  id={id}
                  name="notes"
                  rows={3}
                  placeholder="Tulis sesuatu..."
                  className="w-full rounded-md border border-line bg-surface pl-11 pr-3.5 py-3 text-sm text-ink placeholder:text-ink-soft focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
                />
              </div>
            )}
          </FormField>
        </div>

        <Button type="submit" size="lg" fullWidth>
          Simpan rencana
        </Button>
      </form>
    </div>
  )
}
