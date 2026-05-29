'use client'

import { useState, useTransition } from 'react'
import { Calendar, MapPin, Loader2 } from 'lucide-react'
import { createMemory } from '@/app/actions/memories'
import { processImage, formatFileSize } from '@/lib/image'
import { getFilterCss } from '@/lib/constants/photo-filters'
import { MemoryUploader } from '@/components/molecules/memory-uploader'
import { Input } from '@/components/atoms/input'
import { FormField } from '@/components/molecules/form-field'
import { Button } from '@/components/atoms/button'
import { PrivacyToggle } from '@/components/molecules/privacy-toggle'

interface NewMemoryFormProps {
  hasPartner: boolean
  defaultDate: string
}

export function NewMemoryForm({
  hasPartner,
  defaultDate,
}: NewMemoryFormProps) {
  const [file, setFile] = useState<File | null>(null)
  const [filterKey, setFilterKey] = useState('original')
  const [error, setError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const [processedSize, setProcessedSize] = useState<number | null>(null)

  async function submit(formData: FormData) {
    if (!file) {
      setError('Pilih foto dulu')
      return
    }

    setError(null)

    try {
      // Process: resize + bake filter + JPEG compress
      const result = await processImage(file, {
        maxDimension: 1600,
        quality: 0.85,
        filter: getFilterCss(filterKey),
        mimeType: 'image/jpeg',
      })
      setProcessedSize(result.blob.size)

      // Replace file di formData dengan blob hasil proses
      formData.set('image', result.blob, 'memory.jpg')

      startTransition(async () => {
        await createMemory(formData)
      })
    } catch (e) {
      setError(
        e instanceof Error ? e.message : 'Gagal memproses gambar'
      )
    }
  }

  const disabled = !file || pending

  return (
    <form action={submit} className="space-y-5">
      {/* Uploader + filter strip */}
      <MemoryUploader
        file={file}
        setFile={(f) => {
          setFile(f)
          setProcessedSize(null)
          setError(null)
        }}
        filterKey={filterKey}
        setFilterKey={setFilterKey}
      />

      {/* Meta card */}
      <div className="space-y-4 rounded-3xl bg-surface p-5 shadow-sm">
        <FormField label="Caption" helper="Tulis cerita di balik foto">
          {(id) => (
            <Input
              id={id}
              name="caption"
              placeholder="Mis. Sunset di pantai pertama kalinya..."
              maxLength={500}
            />
          )}
        </FormField>

        <FormField label="Tanggal foto" required>
          {(id) => (
            <Input
              id={id}
              type="date"
              name="taken_at"
              defaultValue={defaultDate}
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
              placeholder="Mis. Pantai Kuta, Bali"
              maxLength={200}
              leftIcon={<MapPin className="h-4 w-4" />}
            />
          )}
        </FormField>

        {hasPartner && <PrivacyToggle />}
      </div>

      {error && (
        <p className="text-center text-xs text-danger">{error}</p>
      )}

      {processedSize !== null && (
        <p className="text-center text-[11px] text-ink-soft">
          Foto dikompres jadi {formatFileSize(processedSize)} sebelum upload
        </p>
      )}

      <Button type="submit" size="lg" fullWidth disabled={disabled}>
        {pending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Memproses & upload...
          </>
        ) : (
          'Simpan momen'
        )}
      </Button>
    </form>
  )
}
