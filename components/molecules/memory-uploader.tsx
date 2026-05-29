'use client'

import { useEffect, useRef, useState } from 'react'
import { Camera, Image as ImageIcon, X, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FilterPicker } from '@/components/molecules/filter-picker'
import { getFilterCss } from '@/lib/constants/photo-filters'

const MAX_RAW_SIZE = 20 * 1024 * 1024 // 20 MB raw (kita compress jadi <1MB)
const ALLOWED = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
]

export interface MemoryUploaderProps {
  /** File asli yang dipilih user (raw) — controlled by parent */
  file: File | null
  setFile: (f: File | null) => void
  /** Filter key yang dipilih — controlled */
  filterKey: string
  setFilterKey: (key: string) => void
}

export function MemoryUploader({
  file,
  setFile,
  filterKey,
  setFilterKey,
}: MemoryUploaderProps) {
  const cameraRef = useRef<HTMLInputElement>(null)
  const galleryRef = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)

  // Buat object URL untuk preview, revoke saat ganti / unmount
  useEffect(() => {
    if (!file) {
      setPreviewUrl(null)
      return
    }
    const url = URL.createObjectURL(file)
    setPreviewUrl(url)
    return () => URL.revokeObjectURL(url)
  }, [file])

  function openCamera() {
    cameraRef.current?.click()
  }
  function openGallery() {
    galleryRef.current?.click()
  }

  function handlePick(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]
    e.target.value = '' // reset biar bisa pilih file yg sama lagi
    if (!f) return

    if (f.size > MAX_RAW_SIZE) {
      setError('Ukuran file mentah maksimal 20 MB.')
      return
    }
    if (!ALLOWED.includes(f.type)) {
      setError('Format harus JPG, PNG, WEBP, GIF, atau HEIC.')
      return
    }

    setError(null)
    setFile(f)
  }

  function clear() {
    setFile(null)
    setError(null)
  }

  return (
    <div className="space-y-3">
      {/* Hidden inputs */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        onChange={handlePick}
      />
      <input
        ref={galleryRef}
        type="file"
        accept={ALLOWED.join(',')}
        className="sr-only"
        onChange={handlePick}
      />

      {previewUrl && file ? (
        <>
          {/* Polaroid preview dengan filter live (CSS) */}
          <div
            className="relative -rotate-1 bg-surface p-3 shadow-lg"
            style={{ boxShadow: '0 20px 40px -12px rgb(45 49 66 / 0.18)' }}
          >
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-3 bg-brand-soft/60 backdrop-blur-sm"
              style={{ clipPath: 'polygon(2% 0, 98% 0, 100% 100%, 0 100%)' }}
            />
            <div className="relative aspect-square overflow-hidden bg-surface-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Preview"
                className="h-full w-full object-cover transition-[filter] duration-200"
                style={{ filter: getFilterCss(filterKey) || undefined }}
              />
            </div>
            <p className="mt-2 truncate text-center text-[10px] text-ink-soft">
              {file.name}
            </p>
          </div>

          {/* Filter strip */}
          <div className="rounded-2xl bg-surface p-3 shadow-sm">
            <p className="mb-2 flex items-center gap-1.5 px-1 text-[10px] font-bold uppercase tracking-wider text-ink-soft">
              <Sparkles className="h-3 w-3 text-brand" />
              Filter
            </p>
            <FilterPicker
              previewUrl={previewUrl}
              value={filterKey}
              onChange={setFilterKey}
            />
          </div>

          {/* Action row */}
          <div className="flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={openCamera}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-sm transition hover:bg-surface-sunken"
            >
              <Camera className="h-3.5 w-3.5" />
              Foto ulang
            </button>
            <button
              type="button"
              onClick={openGallery}
              className="inline-flex items-center gap-1.5 rounded-full bg-surface px-4 py-2 text-xs font-semibold text-ink shadow-sm transition hover:bg-surface-sunken"
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Ganti
            </button>
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1.5 rounded-full bg-danger-soft px-4 py-2 text-xs font-semibold text-danger transition hover:bg-danger hover:text-on-brand"
            >
              <X className="h-3.5 w-3.5" />
              Hapus
            </button>
          </div>
        </>
      ) : (
        <div
          className={cn(
            'space-y-3 rounded-3xl border-2 border-dashed border-line-strong bg-surface-soft/50 p-6 text-center',
            error && 'border-danger bg-danger-soft/30'
          )}
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-on-brand text-brand shadow-md">
            <ImageIcon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-semibold text-ink">Pilih foto</p>
            <p className="text-[11px] text-ink-soft">
              Auto-compress jadi &lt;1 MB
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={openCamera}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-xs font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
            >
              <Camera className="h-4 w-4" />
              Kamera
            </button>
            <button
              type="button"
              onClick={openGallery}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface px-4 py-2.5 text-xs font-semibold text-ink shadow-sm transition hover:bg-surface-sunken active:scale-95"
            >
              <ImageIcon className="h-4 w-4" />
              Galeri HP
            </button>
          </div>
        </div>
      )}

      {error && (
        <p className="text-center text-xs text-danger">{error}</p>
      )}
    </div>
  )
}
