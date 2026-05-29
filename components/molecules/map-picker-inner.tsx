'use client'

import { useEffect, useMemo, useState } from 'react'
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from 'react-leaflet'
import L, { type LatLng, type LatLngTuple } from 'leaflet'

// Custom teardrop pin (avoids leaflet asset path issues)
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

export default function MapPickerInner({
  initial,
  onChange,
}: MapPickerInnerProps) {
  const [marker, setMarker] = useState<LatLngTuple | null>(
    initial ? [initial.lat, initial.lng] : null
  )
  const [center, setCenter] = useState<LatLngTuple>(
    initial ? [initial.lat, initial.lng] : DEFAULT_CENTER
  )

  const icon = useMemo(() => pinIcon(), [])

  function setFromGeo() {
    if (!navigator.geolocation) return
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next: LatLngTuple = [pos.coords.latitude, pos.coords.longitude]
        setMarker(next)
        setCenter(next)
        onChange({ lat: next[0], lng: next[1] })
      },
      () => {
        // ignore — kalau user tolak, biarkan map tetap di posisi sekarang
      },
      { enableHighAccuracy: true, timeout: 8000 }
    )
  }

  function onPick(latlng: LatLng) {
    const next: LatLngTuple = [latlng.lat, latlng.lng]
    setMarker(next)
    onChange({ lat: latlng.lat, lng: latlng.lng })
  }

  return (
    <div className="relative">
      <MapContainer
        center={center}
        zoom={initial ? 15 : 12}
        scrollWheelZoom={true}
        className="h-72 w-full rounded-2xl"
        style={{ zIndex: 0 }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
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

      <p className="mt-2 text-center text-[11px] text-ink-soft">
        Tap di peta untuk pin lokasi
      </p>
    </div>
  )
}
