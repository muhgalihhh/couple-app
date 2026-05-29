import { AlertCircle } from 'lucide-react'
import { createLoveNote } from '@/app/actions/love-notes'
import { getPartner } from '@/lib/db/couples'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { Button } from '@/components/atoms/button'
import { MoodPicker } from '@/components/molecules/mood-picker'
import { PrivacyToggle } from '@/components/molecules/privacy-toggle'

export default async function NewNotePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams
  const partner = await getPartner()

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/notes"
        title="Tulis catatan"
        subtitle={
          partner
            ? `Untuk ${partner.name.split(' ')[0]} ♡`
            : 'Curahan hati atau diari pribadi'
        }
      />

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/15 bg-danger-soft px-4 py-3 text-sm text-danger animate-fade-up"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <form action={createLoveNote} className="space-y-5">
        {/* Letter card — textarea */}
        <div
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-50 via-pink-50/40 to-white p-6 shadow-md"
          style={{
            boxShadow: '0 16px 32px -8px rgb(45 49 66 / 0.12)',
          }}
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
            required
            minLength={1}
            maxLength={2000}
            rows={8}
            autoFocus
            placeholder="Halo sayang, hari ini..."
            className="relative w-full resize-none bg-transparent font-script text-2xl leading-relaxed text-ink placeholder:text-ink-muted/70 focus:outline-none"
          />
        </div>

        {/* Mood picker */}
        <div className="space-y-3">
          <h3 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
            Mood (opsional)
          </h3>
          <MoodPicker />
        </div>

        {/* Privacy */}
        {partner && (
          <div className="rounded-3xl bg-surface p-3 shadow-sm">
            <PrivacyToggle
              sharedLabel="Buat pasangan"
              privateLabel="Diari pribadi"
              sharedDescription={`${partner.name.split(' ')[0]} bisa baca catatan ini`}
              privateDescription="Cuma kamu yang bisa baca"
            />
          </div>
        )}

        <Button type="submit" size="lg" fullWidth>
          Kirim catatan
        </Button>
      </form>
    </div>
  )
}
