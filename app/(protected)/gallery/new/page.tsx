import { AlertCircle } from 'lucide-react'
import { getPartner } from '@/lib/db/couples'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { NewMemoryForm } from '@/components/organisms/new-memory-form'

export default async function NewMemoryPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams
  const partner = await getPartner()
  const today = new Date().toISOString().slice(0, 10)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/gallery"
        title="Tambah momen"
        subtitle="Foto, kasih filter, simpan"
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

      <NewMemoryForm hasPartner={Boolean(partner)} defaultDate={today} />
    </div>
  )
}
