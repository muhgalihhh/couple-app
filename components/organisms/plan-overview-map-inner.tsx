'use client'

import { useEffect, useMemo } from 'react'
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from 'react-leaflet'
import L, { type LatLngBoundsExpression, type LatLngTuple } from 'leaflet'
import { formatTime } from '@/lib/utils'
import type { ActivityWithCoords } from '@/lib/types/date-plans'

interface Props {
  activities: ActivityWithCoords[]
}

function numberedPin(num: number, completed: boolean) {
  const bg = completed ? '#16A34A' : '#F74C6C'
  return L.divIcon({
    html: `<div style="
      position:relative;
      width:36px;height:44px;
      filter:drop-shadow(0 4px 6px rgba(45,49,66,0.3));
    ">
      <div style="
        position:absolute;
        inset:0 0 8px 0;
        background:${bg};
        border:2.5px solid white;
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        display:flex;
        align-items:center;
        justify-content:center;
      ">
        <span style="
          transform:rotate(45deg);
          color:white;
          font-weight:700;
          font-size:13px;
        ">${num}</span>
      </div>
    </div>`,
    className: 'leaflet-couple-num-pin',
    iconSize: [36, 44],
    iconAnchor: [18, 44],
    popupAnchor: [0, -36],
  })
}

function FitBounds({ bounds }: { bounds: LatLngBoundsExpression | null }) {
  const map = useMap()
  useEffect(() => {
    if (!bounds) return
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 16 })
  }, [bounds, map])
  return null
}

export default function PlanOverviewMapInner({ activities }: Props) {
  const points = useMemo<LatLngTuple[]>(
    () => activities.map((a) => [a.latitude, a.longitude]),
    [activities]
  )

  const bounds = useMemo<LatLngBoundsExpression | null>(() => {
    if (points.length === 0) return null
    if (points.length === 1) return [points[0], points[0]]
    return points as LatLngBoundsExpression
  }, [points])

  if (activities.length === 0) return null

  const center: LatLngTuple = points[0] ?? [-6.2, 106.816666]

  return (
    <MapContainer
      center={center}
      zoom={14}
      scrollWheelZoom={false}
      className="h-72 w-full rounded-2xl"
      style={{ zIndex: 0 }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />

      {/* Garis penghubung urutan kunjungan */}
      {points.length > 1 && (
        <Polyline
          positions={points}
          pathOptions={{
            color: '#F74C6C',
            weight: 3,
            opacity: 0.7,
            dashArray: '6 8',
          }}
        />
      )}

      {activities.map((a, idx) => (
        <Marker
          key={a.id}
          position={[a.latitude, a.longitude]}
          icon={numberedPin(idx + 1, a.completed)}
        >
          <Popup closeButton={false}>
            <div style={{ minWidth: 160 }}>
              <p style={{ fontWeight: 700, margin: '0 0 4px', color: '#2D3142' }}>
                {a.title}
              </p>
              <p style={{ margin: 0, fontSize: 11, color: '#6B6F80' }}>
                {a.start_time && <>⏰ {formatTime(a.start_time)} · </>}
                {a.location_name ?? `${a.latitude.toFixed(4)}, ${a.longitude.toFixed(4)}`}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}

      <FitBounds bounds={bounds} />
    </MapContainer>
  )
}
