import Link from 'next/link'
import { Plus, Check } from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { listTransactions } from '@/lib/db/finances'
import { monthRange } from '@/lib/finance'
import { getPartner } from '@/lib/db/couples'
import { FinancesView } from '@/components/organisms/finances-view'

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

export default async function FinancesPage({
  searchParams,
}: {
  searchParams: Promise<{ added?: string; updated?: string; deleted?: string }>
}) {
  const { added, updated, deleted } = await searchParams

  const now = new Date()
  const { from, to } = monthRange(now.getFullYear(), now.getMonth())
  const transactions = await listTransactions(from, to)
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

  const monthLabel = `${monthNames[now.getMonth()]} ${now.getFullYear()}`

  const flash = added
    ? 'Transaksi berhasil ditambahkan.'
    : updated
      ? 'Transaksi berhasil diperbarui.'
      : deleted
        ? 'Transaksi berhasil dihapus.'
        : null

  return (
    <div className="space-y-6 pt-4 pb-4">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-brand">
            ✦ Dompet {partner ? 'Berdua' : 'Sendiri'}
          </p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight tracking-tight text-ink">
            Keuangan
          </h1>
        </div>
        <Link
          href="/finances/new"
          className="inline-flex items-center gap-1.5 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Catat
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

      <FinancesView
        transactions={transactions}
        monthLabel={monthLabel}
        me={me}
        partner={
          partner
            ? { name: partner.name.split(' ')[0], avatar: partner.avatar_url }
            : null
        }
      />
    </div>
  )
}
