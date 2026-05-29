'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet'
import L, { type LatLng, type LatLngTuple } from 'leaflet'
import { Search, X, Loader2, MapPin } from 'lucide-react'

function pinIcon() {
  return L.divIcon({
    html: `<span style="
      display:block;
      width:32px;height:32px;
      background:#F74C6C;
      border-radius:50% 50% 50% 0;
      transform:rotate(-45deg);
      box-shadow:0 4px 10px rgba(247,76,108,0.5);
      border:2px solid white;
    "></span>`,
    className: 'leaflet-couple-pin',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  })
}

const DEFAULT_CENTER: LatLngTuple = [-6.2, 106.816666] // Jakarta

interface MapPickerInnerProps {
  initial: { lat: number; lng: number } | null
  onChange: (latlng: { lat: number; lng: number }) => void
  onNameChange?: (name: string) => void
}

interface NominatimResult {
  place_id: number
  display_name: string
  name?: string
  lat: string
  lon: string
  type?: string
  class?: string
}

function ClickHandler({
  onPick,
}: {
  onPick: (latlng: LatLng) => void
}) {
  useMapEvents({
    click(e) {
      onPick(e.latlng)
    },
  })
  return null
}

function Recenter({ position }: { position: LatLngTuple }) {
  const map = useMap()
  useEffect(() => {
    map.setView(position, Math.max(map.getZoom(), 15))
  }, [position, map])
  return null
}

/**
 * Force re-layout setelah modal terbuka.
 * Leaflet hitung dimensi saat mount — kalau container baru dapat ukuran
 * setelahnya (mis. modal animasi), peta jadi rusak. invalidateSize() fix this.
 */
function InvalidateOnReady() {
  const map = useMap()
  useEffect(() => {
    const timers = [50, 150, 350].map((ms) =>
      window.setTimeout(() => map.invalidateSize(), ms)
    )
    return () => timers.forEach(window.clearTimeout)
  }, [map])
  return null
}

export default function MapPickerInner({
  initial,
  onChange,
  onNameChange,
}: MapPickerInnerProps) {
  const [marker, setMarker] = useState<LatLngTuple | null>(
    initial ? [initial.lat, initial.lng] : null
  )

  const [query, setQuery] = useState('')
  const [results, setResults] = useState<NominatimResult[]>([])
  const [searching, setSearching] = useState(false)
  const [showResults, setShowResults] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  const icon = useMemo(() => pinIcon(), [])

  // Debounced search ke Nominatim
  useEffect(() => {
    const q = query.trim()
    if (q.length < 3) {
      setResults([])
      setShowResults(false)
      return
    }

    abortRef.current?.abort()
    const ac = new AbortController()
    abortRef.current = ac

    setSearching(true)
    const t = window.setTimeout(async () => {
      try {
        const url = new URL('https://nominatim.openstreetmap.org/search')
        url.searchParams.set('q', q)
        url.searchParams.set('format', 'json')
        url.searchParams.set('limit', '6')
        url.searchParams.set('addressdetails', '0')

        const res = await fetch(url.toString(), {
          signal: ac.signal,
          headers: { 'Accept-Language': 'id' },
        })
        if (!res.ok) throw new Error('search failed')
        const data: NominatimResult[] = await res.json()
        setResults(data)
        setShowResults(true)
      } catch (e) {
        if ((e as Error).name === 'AbortError') return
        console.error('[Nominatim]', e)
      } finally {
        if (!ac.signal.aborted) setSearching(false)
      }
    }, 500)

    return () => {
      window.clearTimeout(t)
      ac.abort()
    }
  }, [query])

  function setFromGeo() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: LatLngTuple = [pos.coords.latitude, pos.coords.longitude]
        setMarker(next)
        onChange({ lat: next[0], lng: next[1] })
      },
      () => {},
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  function onPick(latlng: LatLng) {
    const next: LatLngTuple = [latlng.lat, latlng.lng]
    setMarker(next)
    onChange({ lat: latlng.lat, lng: latlng.lng })
  }

  function pickResult(r: NominatimResult) {
    const lat = parseFloat(r.lat)
    const lng = parseFloat(r.lon)
    const next: LatLngTuple = [lat, lng]
    setMarker(next)
    onChange({ lat, lng })
    onNameChange?.(extractShortName(r))
    setShowResults(false)
    setQuery(extractShortName(r))
  }

  function clearSearch() {
    setQuery('')
    setResults([])
    setShowResults(false)
  }

  return (
    <div className="space-y-2">
      {/* Search box */}
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-soft" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setShowResults(true)}
          placeholder="Cari tempat (mis. Cafe Sunset, Mall ABC)..."
          className="h-11 w-full rounded-full border border-line bg-surface pl-10 pr-10 text-sm text-ink placeholder:text-ink-muted focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/15"
        />
        {query && (
          <button
            type="button"
            onClick={clearSearch}
            aria-label="Clear"
            className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-ink-soft transition hover:bg-surface-sunken"
          >
            {searching ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <X className="h-3.5 w-3.5" />
            )}
          </button>
        )}

        {/* Results dropdown */}
        {showResults && (
          <div className="absolute left-0 right-0 top-full z-[450] mt-1 overflow-hidden rounded-2xl bg-surface shadow-lg ring-1 ring-line">
            {results.length === 0 && !searching && query.length >= 3 ? (
              <div className="px-4 py-3 text-center text-xs text-ink-soft">
                Tidak ada hasil
              </div>
            ) : (
              <ul className="max-h-64 overflow-y-auto">
                {results.map((r) => (
                  <li key={r.place_id}>
                    <button
                      type="button"
                      onClick={() => pickResult(r)}
                      className="flex w-full items-start gap-2 px-3 py-2 text-left transition hover:bg-brand-softer"
                    >
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-ink">
                          {extractShortName(r)}
                        </span>
                        <span className="block truncate text-[11px] text-ink-soft">
                          {extractAddress(r)}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <div className="relative">
        <MapContainer
          center={marker ?? DEFAULT_CENTER}
          zoom={marker ? 15 : 11}
          scrollWheelZoom={true}
          className="h-72 w-full rounded-2xl"
          style={{ zIndex: 0 }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          />
          <InvalidateOnReady />
          <ClickHandler onPick={onPick} />
          {marker && <Marker position={marker} icon={icon} />}
          {marker && <Recenter position={marker} />}
        </MapContainer>

        <button
          type="button"
          onClick={setFromGeo}
          className="absolute right-3 top-3 z-[400] inline-flex items-center gap-1.5 rounded-full bg-on-brand px-3 py-1.5 text-xs font-semibold text-brand shadow-md transition hover:bg-brand hover:text-on-brand"
        >
          📍 Lokasiku
        </button>
      </div>

      <p className="text-center text-[11px] text-ink-soft">
        Cari di atas, tap di peta, atau pakai lokasi sekarang
      </p>
    </div>
  )
}

function extractShortName(r: NominatimResult): string {
  if (r.name) return r.name
  return r.display_name.split(',')[0]
}

function extractAddress(r: NominatimResult): string {
  const parts = r.display_name.split(',').map((p) => p.trim())
  if (parts.length <= 1) return ''
  return parts.slice(1).join(', ')
}
