import { AlertCircle, Calendar, MapPin } from 'lucide-react'
import { notFound, redirect } from 'next/navigation'
import { getMemory } from '@/lib/db/memories'
import { getPartner } from '@/lib/db/couples'
import { updateMemory } from '@/app/actions/memories'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Input } from '@/components/atoms/input'
import { FormField } from '@/components/molecules/form-field'
import { Button } from '@/components/atoms/button'
import { PrivacyToggle } from '@/components/molecules/privacy-toggle'
import { DeleteMemoryButton } from '@/components/molecules/delete-memory-button'

export default async function EditMemoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { id } = await params
  const { error } = await searchParams
  const memory = await getMemory(id)
  if (!memory) notFound()

  if (!memory.is_mine) {
    redirect('/gallery?error=Tidak+bisa+edit+momen+pasangan')
  }

  const partner = await getPartner()
  const update = updateMemory.bind(null, id)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back={`/gallery/${id}`}
        title="Edit momen"
        subtitle={memory.caption ?? 'Ubah detail momen'}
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

      {/* Preview foto (read-only) */}
      <div
        className="relative -rotate-1 bg-surface p-3 shadow-md mx-auto max-w-[200px]"
        style={{ boxShadow: '0 16px 32px -8px rgb(45 49 66 / 0.18)' }}
      >
        <div className="relative aspect-square overflow-hidden bg-surface-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={memory.image_url}
            alt={memory.caption ?? 'Momen'}
            className="h-full w-full object-cover"
          />
        </div>
        <p className="mt-2 text-center text-[10px] text-ink-soft">
          Foto tidak bisa diganti — hapus & upload baru kalau perlu
        </p>
      </div>

      <form action={update} className="space-y-4">
        <div className="space-y-4 rounded-3xl bg-surface p-5 shadow-sm">
          <FormField label="Caption">
            {(id) => (
              <Input
                id={id}
                name="caption"
                defaultValue={memory.caption ?? ''}
                maxLength={500}
                placeholder="Tulis cerita..."
              />
            )}
          </FormField>

          <FormField label="Tanggal foto" required>
            {(id) => (
              <Input
                id={id}
                type="date"
                name="taken_at"
                defaultValue={memory.taken_at}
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
                defaultValue={memory.location ?? ''}
                maxLength={200}
                leftIcon={<MapPin className="h-4 w-4" />}
              />
            )}
          </FormField>

          {partner && <PrivacyToggle defaultShared={memory.shared} />}
        </div>

        <Button type="submit" size="lg" fullWidth>
          Simpan perubahan
        </Button>
      </form>

      <div className="pt-2">
        <DeleteMemoryButton id={memory.id} />
      </div>
    </div>
  )
}
