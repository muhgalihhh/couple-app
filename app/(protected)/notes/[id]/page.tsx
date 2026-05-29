import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Pencil, Lock } from 'lucide-react'
import { getLoveNote } from '@/lib/db/love-notes'
import { getMood } from '@/lib/constants/note-moods'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { OwnerChip } from '@/components/atoms/owner-chip'

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const note = await getLoveNote(id)
  if (!note) notFound()

  const mood = getMood(note.mood)
  const date = new Date(note.created_at).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const time = new Date(note.created_at).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/notes"
        title="Catatan"
        subtitle={date}
        actions={
          note.is_mine ? (
            <Link
              href={`/notes/${note.id}/edit`}
              aria-label="Edit catatan"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-surface text-ink-soft shadow-sm transition hover:bg-brand hover:text-on-brand hover:shadow-brand"
            >
              <Pencil className="h-4 w-4" />
            </Link>
          ) : null
        }
      />

      {/* Letter */}
      <section
        className={`relative overflow-hidden rounded-[28px] bg-gradient-to-br ${mood.cardBg} p-6 shadow-lg animate-fade-up stagger-1`}
        style={{ boxShadow: '0 24px 48px -12px rgb(45 49 66 / 0.18)' }}
      >
        {/* Lined paper */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(transparent, transparent 31px, #2D3142 31px, #2D3142 32px)',
            backgroundPositionY: '40px',
          }}
        />

        {/* Mood + meta */}
        <div className="relative mb-4 flex items-start justify-between gap-2">
          <div
            className={`flex h-14 w-14 items-center justify-center rounded-full text-3xl shadow-sm ${mood.accent}`}
          >
            {mood.emoji}
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-soft">
              {mood.label}
            </span>
            {!note.shared && (
              <span className="inline-flex items-center gap-1 rounded-full bg-ink/15 px-2 py-0.5 text-[10px] font-semibold text-ink-soft">
                <Lock className="h-2.5 w-2.5" /> Privat
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <p className="relative font-script text-2xl leading-snug text-ink whitespace-pre-wrap break-words">
          {note.content}
        </p>

        {/* Signature */}
        <div className="relative mt-6 flex items-center justify-between gap-2 border-t border-ink/15 pt-4">
          <div className="flex items-center gap-2 text-xs text-ink-soft">
            {note.is_mine ? (
              <span>Ditulis kamu</span>
            ) : note.owner_name ? (
              <>
                <span>Dari</span>
                <OwnerChip
                  name={note.owner_name}
                  avatar={note.owner_avatar}
                />
              </>
            ) : null}
          </div>
          <span className="text-xs text-ink-muted tabular-nums">{time}</span>
        </div>
      </section>
    </div>
  )
}
