import { AlertCircle, KeyRound, Sparkles, Users, Check } from 'lucide-react'
import { redirect } from 'next/navigation'
import { getMyInviteCode, formatInviteCode, getPartner } from '@/lib/db/couples'
import { connectByCode } from '@/app/actions/couples'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { InviteCodeCard } from '@/components/molecules/invite-code-card'
import { Input } from '@/components/atoms/input'
import { Button } from '@/components/atoms/button'

export default async function ConnectPartnerPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams

  // Sudah terhubung? Redirect ke dashboard
  const partner = await getPartner()
  if (partner) {
    redirect('/dashboard')
  }

  const rawCode = await getMyInviteCode()
  const displayCode = rawCode ? formatInviteCode(rawCode) : '...'

  return (
    <div className="space-y-6 pb-4">
      <ScreenHeader
        back="/dashboard"
        title="Hubungkan pasangan"
        subtitle="Tukar kode untuk saling terhubung"
      />

      {/* Invite code */}
      <section className="animate-fade-up stagger-1">
        <InviteCodeCard code={displayCode} />
      </section>

      {/* Divider */}
      <div className="flex items-center gap-3 px-2">
        <div className="h-px flex-1 bg-line" />
        <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
          atau
        </span>
        <div className="h-px flex-1 bg-line" />
      </div>

      {/* Enter partner's code */}
      <section className="animate-fade-up stagger-2">
        <div className="rounded-3xl bg-surface p-5 shadow-sm">
          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-lavender-soft text-info">
              <KeyRound className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">
                Punya kode pasangan?
              </p>
              <p className="text-xs text-ink-soft">
                Masukkan kode dari pasanganmu di sini
              </p>
            </div>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2 rounded-2xl border border-danger/15 bg-danger-soft px-3.5 py-2.5 text-xs text-danger"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{decodeURIComponent(error)}</span>
            </div>
          )}

          <form action={connectByCode} className="space-y-3">
            <Input
              name="code"
              placeholder="ABC-XYZ"
              required
              minLength={6}
              maxLength={10}
              autoComplete="off"
              autoCapitalize="characters"
              className="text-center font-display text-xl tracking-[0.2em] uppercase placeholder:tracking-[0.2em]"
            />
            <Button type="submit" fullWidth>
              <Check className="h-4 w-4" />
              Hubungkan
            </Button>
          </form>
        </div>
      </section>

      {/* How it works */}
      <section className="animate-fade-up stagger-3">
        <div className="rounded-3xl bg-surface-soft p-5">
          <div className="mb-3 flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-brand" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink-soft">
              Cara kerjanya
            </h3>
          </div>
          <ol className="space-y-2.5">
            <StepRow no={1} text="Bagikan kode di atas ke pasanganmu (boleh lewat WhatsApp, dll)." />
            <StepRow no={2} text="Pasangan login ke couple. dan masukkan kodemu di kolom ini." />
            <StepRow no={3} text="Akun langsung terhubung — siap berbagi rencana, budget, dan momen." />
          </ol>
        </div>
      </section>

      <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-ink-muted">
        <Users className="h-3 w-3" />
        Akun cuma bisa terhubung dengan satu pasangan
      </p>
    </div>
  )
}

function StepRow({ no, text }: { no: number; text: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-[11px] font-bold text-on-brand">
        {no}
      </span>
      <span className="text-sm leading-relaxed text-ink">{text}</span>
    </li>
  )
}
