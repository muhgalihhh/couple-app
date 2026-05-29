import Link from 'next/link'
import { cn, formatDateID } from '@/lib/utils'
import { OwnerChip } from '@/components/atoms/owner-chip'
import type { MemoryWithUrl } from '@/lib/types/memories'

interface MemoryCardProps {
  memory: MemoryWithUrl
  /** Index untuk variasi tilt — diberikan parent saat map() */
  index?: number
}

const tilts = ['-rotate-[2.5deg]', 'rotate-[2deg]', '-rotate-[1deg]', 'rotate-[1.5deg]']

export function MemoryCard({ memory, index = 0 }: MemoryCardProps) {
  const tilt = tilts[index % tilts.length]

  return (
    <Link
      href={`/gallery/${memory.id}`}
      className={cn(
        'group relative block bg-surface p-2.5 shadow-md transition-all duration-300 hover:rotate-0 hover:scale-[1.02]',
        tilt
      )}
      style={{
        boxShadow:
          '0 16px 32px -8px rgb(45 49 66 / 0.18), 0 4px 8px -2px rgb(45 49 66 / 0.06)',
      }}
    >
      {/* Tape strip */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2 left-1/2 z-10 h-5 w-12 -translate-x-1/2 -rotate-3 bg-brand-soft/60 backdrop-blur-sm"
        style={{ clipPath: 'polygon(3% 0, 97% 0, 100% 100%, 0 100%)' }}
      />

      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-surface-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={memory.image_url}
          alt={memory.caption ?? 'Momen'}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {!memory.shared && (
          <span className="absolute right-1.5 top-1.5 rounded-full bg-ink/70 px-2 py-0.5 text-[9px] font-semibold text-on-brand backdrop-blur-sm">
            privat
          </span>
        )}
      </div>

      {/* Caption + meta */}
      <div className="px-1 pb-1 pt-2.5">
        {memory.caption && (
          <p className="line-clamp-2 font-script text-base leading-tight text-ink">
            {memory.caption}
          </p>
        )}
        <div className="mt-1 flex items-center justify-between gap-1">
          <p className="text-[10px] uppercase tracking-wider text-ink-soft">
            {formatDateID(memory.taken_at, {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
          {!memory.is_mine && memory.owner_name && (
            <OwnerChip
              name={memory.owner_name}
              avatar={memory.owner_avatar}
              className="!px-1 !py-0 !text-[9px]"
            />
          )}
        </div>
      </div>
    </Link>
  )
}
