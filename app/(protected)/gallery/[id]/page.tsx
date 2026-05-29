import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Calendar, MapPin, Pencil, Lock } from 'lucide-react'
import { getMemory } from '@/lib/db/memories'
import { formatDateID } from '@/lib/utils'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { OwnerChip } from '@/components/atoms/owner-chip'

export default async function MemoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const memory = await getMemory(id)
  if (!memory) notFound()

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/gallery"
        title="Momen"
        subtitle={formatDateID(memory.taken_at)}
        actions={
          memory.is_mine ? (
            <Link
              href={`/gallery/${memory.id}/edit`}
              aria-label="Edit momen"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink-soft shadow-sm transition hover:bg-brand hover:text-on-brand hover:shadow-brand"
            >
              <Pencil className="h-4 w-4" />
            </Link>
          ) : null
        }
      />

      {/* Polaroid hero */}
      <section
        className="relative -rotate-1 bg-surface p-4 shadow-lg animate-fade-up stagger-1"
        style={{
          boxShadow: '0 24px 48px -12px rgb(45 49 66 / 0.2)',
        }}
      >
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 z-10 h-7 w-20 -translate-x-1/2 -rotate-3 bg-brand-soft/60 backdrop-blur-sm"
          style={{ clipPath: 'polygon(2% 0, 98% 0, 100% 100%, 0 100%)' }}
        />
        <div className="relative aspect-square overflow-hidden bg-surface-soft">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={memory.image_url}
            alt={memory.caption ?? 'Momen'}
            className="h-full w-full object-cover"
          />
        </div>
        {memory.caption && (
          <p className="mt-4 px-1 font-script text-2xl leading-tight text-ink">
            {memory.caption}
          </p>
        )}
      </section>

      {/* Meta info */}
      <section className="space-y-3 animate-fade-up stagger-2">
        <div className="rounded-3xl bg-surface p-4 shadow-sm">
          <ul className="divide-y divide-line">
            <MetaRow
              icon={<Calendar className="h-4 w-4" />}
              label="Tanggal foto"
              value={formatDateID(memory.taken_at)}
            />
            {memory.location && (
              <MetaRow
                icon={<MapPin className="h-4 w-4" />}
                label="Lokasi"
                value={memory.location}
              />
            )}
            {!memory.is_mine && memory.owner_name && (
              <MetaRow
                icon={
                  <OwnerChip
                    name={memory.owner_name}
                    avatar={memory.owner_avatar}
                    className="!px-0 !py-0 !bg-transparent"
                  />
                }
                label="Diunggah oleh"
                value={memory.owner_name}
              />
            )}
            {!memory.shared && (
              <MetaRow
                icon={<Lock className="h-4 w-4" />}
                label="Privasi"
                value="Privat (cuma kamu)"
              />
            )}
          </ul>
        </div>
      </section>
    </div>
  )
}

function MetaRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
}) {
  return (
    <li className="flex items-center justify-between gap-3 py-3">
      <span className="flex items-center gap-2 text-xs text-ink-soft">
        {icon}
        {label}
      </span>
      <span className="text-right text-sm font-semibold text-ink">{value}</span>
    </li>
  )
}
