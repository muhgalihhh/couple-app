import Link from 'next/link'
import { Plus, Check } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { listLoveNotes } from '@/lib/db/love-notes'
import { getPartner } from '@/lib/db/couples'
import { NotesView } from '@/components/organisms/notes-view'

export default async function NotesPage({
  searchParams,
}: {
  searchParams: Promise<{ added?: string; updated?: string; deleted?: string }>
}) {
  const { added, updated, deleted } = await searchParams

  const notes = await listLoveNotes()
  const partner = await getPartner()

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  const me = user
    ? {
        name:
          (user.user_metadata?.full_name ?? user.email ?? 'Aku').split(' ')[0],
        avatar: user.user_metadata?.avatar_url ?? null,
      }
    : undefined

  const flash = added
    ? 'Catatan terkirim ♡'
    : updated
      ? 'Catatan diperbarui.'
      : deleted
        ? 'Catatan dihapus.'
        : null

  return (
    <div className="space-y-6 pt-4 pb-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
            ✦ Surat Cinta
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-ink">
            Catatan
          </h1>
        </div>
        <Link
          href="/notes/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Tulis
        </Link>
      </div>

      {flash && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-2xl border border-success/15 bg-success-soft px-4 py-3 text-sm text-success animate-fade-up"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{flash}</span>
        </div>
      )}

      {notes.length === 0 ? (
        <EmptyState />
      ) : (
        <NotesView
          notes={notes}
          me={me}
          partner={
            partner
              ? { name: partner.name.split(' ')[0], avatar: partner.avatar_url }
              : null
          }
        />
      )}
    </div>
  )
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl bg-surface p-8 text-center shadow-sm">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-soft via-on-brand to-accent-soft text-2xl">
        💌
      </div>
      <div className="space-y-1">
        <p className="font-display text-lg font-semibold text-ink">
          Belum ada surat cinta
        </p>
        <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
          Tulis catatan manis untuk pasanganmu — atau diari pribadi yang
          cuma kamu yang lihat.
        </p>
      </div>
      <Link
        href="/notes/new"
        className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-brand px-5 py-2 text-xs font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
      >
        <Plus className="h-3.5 w-3.5" />
        Tulis catatan pertama
      </Link>
    </div>
  )
}
