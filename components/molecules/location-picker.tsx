'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import dynamic from 'next/dynamic'
import { MapPin, X, Check } from 'lucide-react'
import { Input } from '@/components/atoms/input'
import { cn } from '@/lib/utils'

const MapPickerInner = dynamic(
  () => import('@/components/molecules/map-picker-inner'),
  { ssr: false, loading: () => <MapSkeleton /> }
)

interface LocationPickerProps {
  /** Default location name */
  defaultName?: string | null
  defaultLat?: number | null
  defaultLng?: number | null
  /** Field names untuk form */
  nameField?: string
  latField?: string
  lngField?: string
}

export function LocationPicker({
  defaultName,
  defaultLat,
  defaultLng,
  nameField = 'location_name',
  latField = 'latitude',
  lngField = 'longitude',
}: LocationPickerProps) {
  const [name, setName] = useState(defaultName ?? '')
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(
    defaultLat != null && defaultLng != null
      ? { lat: defaultLat, lng: defaultLng }
      : null
  )
  const [draft, setDraft] = useState(coords)
  const [draftName, setDraftName] = useState<string | null>(null)
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!open) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open])

  function openPicker() {
    setDraft(coords)
    setDraftName(null)
    setOpen(true)
  }
  function confirmPick() {
    setCoords(draft)
    // Auto-fill nama kalau user pick dari search & belum isi nama manual
    if (draftName && !name.trim()) {
      setName(draftName)
    }
    setOpen(false)
  }
  function clearPin() {
    setCoords(null)
    setDraft(null)
  }

  return (
    <div className="space-y-2">
      {/* Hidden form fields */}
      <input type="hidden" name={latField} value={coords?.lat ?? ''} />
      <input type="hidden" name={lngField} value={coords?.lng ?? ''} />

      <div className="relative">
        <Input
          name={nameField}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Cafe XYZ, Mall ABC, dst."
          maxLength={200}
          leftIcon={<MapPin className="h-4 w-4" />}
        />
      </div>

      {/* Pin row */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={openPicker}
          className={cn(
            'group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition',
            coords
              ? 'bg-brand-soft text-brand hover:bg-brand hover:text-on-brand'
              : 'bg-surface-sunken text-ink-soft hover:bg-brand-soft hover:text-brand'
          )}
        >
          <MapPin className="h-3.5 w-3.5" />
          {coords ? 'Pin sudah diset' : 'Tambah pin'}
        </button>
        {coords && (
          <>
            <span className="text-[10px] tabular-nums text-ink-muted">
              {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
            </span>
            <button
              type="button"
              onClick={clearPin}
              className="ml-auto inline-flex items-center gap-0.5 rounded-full px-2 py-1 text-[11px] text-ink-soft transition hover:text-danger"
            >
              <X className="h-3 w-3" /> hapus pin
            </button>
          </>
        )}
      </div>

      {/* Modal picker */}
      {open &&
        mounted &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center"
            role="dialog"
            aria-modal="true"
          >
            <button
              type="button"
              aria-label="Tutup"
              onClick={() => setOpen(false)}
              className="absolute inset-0 cursor-default bg-ink/45 backdrop-blur-sm animate-fade-in"
            />
            <div className="relative z-10 mx-auto w-full max-w-md animate-scale-in rounded-t-[32px] bg-surface p-4 shadow-lg sm:rounded-3xl sm:m-4">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold text-ink">
                  Pin lokasi
                </h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Tutup"
                  className="flex h-9 w-9 items-center justify-center rounded-full text-ink-soft transition hover:bg-surface-sunken"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <MapPickerInner
                initial={draft}
                onChange={setDraft}
                onNameChange={setDraftName}
              />

              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="h-11 flex-1 rounded-full font-semibold text-ink-soft transition hover:bg-surface-sunken"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={confirmPick}
                  disabled={!draft}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-brand font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover disabled:opacity-60"
                >
                  <Check className="h-4 w-4" />
                  Simpan pin
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

function MapSkeleton() {
  return (
    <div className="flex h-72 w-full items-center justify-center rounded-2xl bg-surface-sunken">
      <span className="text-xs text-ink-soft">Memuat peta...</span>
    </div>
  )
}
