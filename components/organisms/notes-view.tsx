'use client'

import { useMemo, useState } from 'react'
import { NoteCard } from '@/components/molecules/note-card'
import {
  OwnerFilterTabs,
  type OwnerScope,
} from '@/components/molecules/owner-filter-tabs'
import type { LoveNoteWithOwner } from '@/lib/types/love-notes'

interface NotesViewProps {
  notes: LoveNoteWithOwner[]
  partner?: { name: string; avatar?: string | null } | null
  me?: { name: string; avatar?: string | null }
}

export function NotesView({ notes, partner, me }: NotesViewProps) {
  const hasPartner = Boolean(partner)
  const [scope, setScope] = useState<OwnerScope>('mine')

  const filtered = useMemo(() => {
    if (!hasPartner) return notes
    return notes.filter((n) =>
      scope === 'mine' ? n.is_mine : !n.is_mine
    )
  }, [notes, scope, hasPartner])

  const myCount = useMemo(
    () => notes.filter((n) => n.is_mine).length,
    [notes]
  )
  const partnerCount = useMemo(
    () => notes.filter((n) => !n.is_mine).length,
    [notes]
  )

  return (
    <div className="space-y-5 animate-fade-in">
      {hasPartner && (
        <OwnerFilterTabs
          value={scope}
          onChange={setScope}
          myCount={myCount}
          partnerCount={partnerCount}
          myAvatar={me?.avatar}
          myName={me?.name ?? 'Aku'}
          partnerAvatar={partner?.avatar}
          partnerName={partner?.name ?? 'Pasangan'}
          myLabel="Aku tulis"
          partnerLabel={`${partner?.name ?? 'Pasangan'} tulis`}
        />
      )}

      {filtered.length === 0 ? (
        <EmptyScope hasPartner={hasPartner} scope={scope} />
      ) : (
        <div className="space-y-4">
          {filtered.map((note, idx) => (
            <NoteCard key={note.id} note={note} index={idx} />
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyScope({
  hasPartner,
  scope,
}: {
  hasPartner: boolean
  scope: OwnerScope
}) {
  return (
    <div className="rounded-3xl bg-surface p-8 text-center shadow-sm">
      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-soft via-on-brand to-accent-soft text-2xl">
        💌
      </div>
      <p className="font-display text-base font-semibold text-ink">
        {!hasPartner
          ? 'Belum ada catatan'
          : scope === 'mine'
            ? 'Kamu belum nulis apa-apa'
            : 'Pasangan belum nulis apa-apa'}
      </p>
      <p className="mt-1 text-xs text-ink-soft">
        {!hasPartner || scope === 'mine'
          ? 'Tap Tulis untuk mulai mencatat.'
          : 'Tunggu pasangan, atau cek tab kamu.'}
      </p>
    </div>
  )
}
