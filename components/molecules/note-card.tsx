import Link from 'next/link'
import { Lock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { getMood } from '@/lib/constants/note-moods'
import { OwnerChip } from '@/components/atoms/owner-chip'
import type { LoveNoteWithOwner } from '@/lib/types/love-notes'

interface NoteCardProps {
  note: LoveNoteWithOwner
  /** Index dari list, untuk variasi tilt */
  index?: number
}

const tilts = ['-rotate-[0.8deg]', 'rotate-[0.6deg]', '-rotate-[0.4deg]', 'rotate-[1deg]']

function formatRelative(iso: string): string {
  const date = new Date(iso)
  const now = Date.now()
  const diff = Math.floor((now - date.getTime()) / 1000) // in seconds

  if (diff < 60) return 'Baru saja'
  if (diff < 3600) return `${Math.floor(diff / 60)} mnt lalu`
  if (diff < 86400) return `${Math.floor(diff / 3600)} jam lalu`
  if (diff < 7 * 86400) return `${Math.floor(diff / 86400)} hari lalu`

  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year:
      date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
  })
}

export function NoteCard({ note, index = 0 }: NoteCardProps) {
  const mood = getMood(note.mood)
  const tilt = tilts[index % tilts.length]

  return (
    <Link
      href={`/notes/${note.id}`}
      className={cn(
        'group relative block overflow-hidden rounded-[28px] bg-gradient-to-br p-5 shadow-md transition-all duration-300',
        'hover:rotate-0 hover:scale-[1.02] hover:shadow-lg',
        mood.cardBg,
        tilt
      )}
      style={{
        boxShadow: '0 12px 28px -8px rgb(45 49 66 / 0.18)',
      }}
    >
      {/* Lined paper background hint */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(transparent, transparent 27px, #2D3142 27px, #2D3142 28px)',
          backgroundPositionY: '40px',
        }}
      />

      {/* Top: mood + meta */}
      <div className="relative mb-3 flex items-start justify-between gap-2">
        <div
          className={cn(
            'flex h-10 w-10 items-center justify-center rounded-full text-xl shadow-sm',
            mood.accent
          )}
        >
          {mood.emoji}
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">
            {mood.label}
          </span>
          {!note.shared && (
            <span className="inline-flex items-center gap-1 rounded-full bg-ink/10 px-1.5 py-0.5 text-[9px] font-semibold text-ink-soft">
              <Lock className="h-2.5 w-2.5" />
              privat
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <p className="relative font-script text-xl leading-snug text-ink line-clamp-6">
        {note.content}
      </p>

      {/* Footer */}
      <div className="relative mt-4 flex items-center justify-between gap-2 border-t border-ink/10 pt-3">
        <div className="flex items-center gap-1.5">
          {note.is_mine ? (
            <span className="text-[10px] font-medium text-ink-soft">
              Dari kamu
            </span>
          ) : note.owner_name ? (
            <span className="text-[10px] font-medium text-ink-soft">
              Dari{' '}
              <OwnerChip
                name={note.owner_name}
                avatar={note.owner_avatar}
                className="!ml-0.5 !inline-flex"
              />
            </span>
          ) : null}
        </div>
        <span className="text-[10px] text-ink-muted">
          {formatRelative(note.created_at)}
        </span>
      </div>
    </Link>
  )
}
