import Link from 'next/link'
import { Plus, Check } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { listDatePlans } from '@/lib/db/date-plans'
import { getPartner } from '@/lib/db/couples'
import { PartnerRequiredState } from '@/components/organisms/partner-required-state'
import { PlansView } from '@/components/organisms/plans-view'

export default async function DatePlansPage({
  searchParams,
}: {
  searchParams: Promise<{ solo?: string; deleted?: string }>
}) {
  const { solo, deleted } = await searchParams
  const partner = await getPartner()
  const plans = await listDatePlans()

  const showGate = !partner && plans.length === 0 && solo !== '1'

  if (showGate) {
    const supabase = await createClient()
    const {
      data: { user },
    } = await supabase.auth.getUser()
    const userName =
      user?.user_metadata?.full_name ?? user?.email?.split('@')[0]

    return (
      <div className="space-y-5 pt-4 pb-4">
        <PageHeader />
        <PartnerRequiredState
          feature="Rencana Kencan"
          description="Susun jadwal, atur budget, dan bagi tugas — semua lebih seru kalau dilakukan berdua."
          userName={userName}
          userAvatar={user?.user_metadata?.avatar_url}
          bypassHref="/date-plans?solo=1"
          bypassLabel="Coba dulu sendiri →"
        />
      </div>
    )
  }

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

  return (
    <div className="space-y-5 pt-4 pb-4">
      <PageHeader withCta />

      {deleted === '1' && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-2xl border border-success/15 bg-success-soft px-4 py-3 text-sm text-success animate-fade-up"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Rencana berhasil dihapus.</span>
        </div>
      )}

      {plans.length === 0 ? (
        <EmptyPlans />
      ) : (
        <PlansView
          plans={plans}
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

function PageHeader({ withCta = false }: { withCta?: boolean }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
          ✦ Rencana Kalian
        </p>
        <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-ink">
          Kencan
        </h1>
      </div>
      {withCta && (
        <Link
          href="/date-plans/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Buat
        </Link>
      )}
    </div>
  )
}

function EmptyPlans() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl bg-surface p-8 text-center shadow-sm">
      <p className="font-display text-lg font-semibold text-ink">
        Belum ada rencana
      </p>
      <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
        Tap tombol <strong className="text-brand">Buat</strong> di atas untuk
        mulai menyusun kencan pertama.
      </p>
    </div>
  )
}
