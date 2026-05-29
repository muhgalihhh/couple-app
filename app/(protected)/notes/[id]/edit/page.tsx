import { AlertCircle } from 'lucide-react'
import { notFound, redirect } from 'next/navigation'
import { getLoveNote } from '@/lib/db/love-notes'
import { getPartner } from '@/lib/db/couples'
import { updateLoveNote } from '@/app/actions/love-notes'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Button } from '@/components/atoms/button'
import { MoodPicker } from '@/components/molecules/mood-picker'
import { PrivacyToggle } from '@/components/molecules/privacy-toggle'
import { DeleteNoteButton } from '@/components/molecules/delete-note-button'

export default async function EditNotePage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { id } = await params
  const { error } = await searchParams
  const note = await getLoveNote(id)
  if (!note) notFound()

  if (!note.is_mine) {
    redirect('/notes?error=Tidak+bisa+edit+catatan+pasangan')
  }

  const partner = await getPartner()
  const update = updateLoveNote.bind(null, id)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader back={`/notes/${id}`} title="Edit catatan" />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/15 bg-danger-soft px-4 py-3 text-sm text-danger animate-fade-up"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <form action={update} className="space-y-5">
        <div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-pink-50/40 to-white p-6 shadow-md"
          style={{ boxShadow: '0 16px 32px -8px rgb(45 49 66 / 0.12)' }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(transparent, transparent 31px, #2D3142 31px, #2D3142 32px)',
              backgroundPositionY: '40px',
            }}
          />
          <textarea
            name="content"
            defaultValue={note.content}
            required
            minLength={1}
            maxLength={2000}
            rows={8}
            className="relative w-full resize-none bg-transparent font-script text-2xl leading-relaxed text-ink placeholder:text-ink-muted/70 focus:outline-none"
          />
        </div>

        <div className="space-y-3">
          <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
            Mood
          </h3>
          <MoodPicker defaultValue={note.mood} />
        </div>

        {partner && (
          <div className="rounded-3xl bg-surface p-3 shadow-sm">
            <PrivacyToggle
              defaultShared={note.shared}
              sharedLabel="Buat pasangan"
              privateLabel="Diari pribadi"
              sharedDescription={`${partner.name.split(' ')[0]} bisa baca`}
              privateDescription="Cuma kamu yang bisa baca"
            />
          </div>
        )}

        <Button type="submit" size="lg" fullWidth>
          Simpan perubahan
        </Button>
      </form>

      <div className="pt-2">
        <DeleteNoteButton id={note.id} />
      </div>
    </div>
  )
}
