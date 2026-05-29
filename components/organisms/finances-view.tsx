'use client'

import { useMemo, useState } from 'react'
import { MonthlySummary } from '@/components/organisms/monthly-summary'
import { TransactionsList } from '@/components/organisms/transactions-list'
import {
  OwnerFilterTabs,
  type OwnerScope,
} from '@/components/molecules/owner-filter-tabs'
import { summarize } from '@/lib/finance'
import type { TransactionWithOwner } from '@/lib/types/finances'

interface FinancesViewProps {
  transactions: TransactionWithOwner[]
  monthLabel: string
  partner?: {
    name: string
    avatar?: string | null
  } | null
  me?: {
    name: string
    avatar?: string | null
  }
}

export function FinancesView({
  transactions,
  monthLabel,
  partner,
  me,
}: FinancesViewProps) {
  const hasPartner = Boolean(partner)
  const [scope, setScope] = useState<OwnerScope>('mine')

  const filtered = useMemo(() => {
    if (!hasPartner) return transactions
    return transactions.filter((t) =>
      scope === 'mine' ? t.is_mine : !t.is_mine
    )
  }, [transactions, scope, hasPartner])

  const summary = useMemo(() => summarize(filtered), [filtered])

  const myCount = useMemo(
    () => transactions.filter((t) => t.is_mine).length,
    [transactions]
  )
  const partnerCount = useMemo(
    () => transactions.filter((t) => !t.is_mine).length,
    [transactions]
  )

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Owner filter */}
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
        />
      )}

      {/* Monthly summary (otomatis hitung ulang sesuai filter) */}
      <MonthlySummary monthLabel={monthLabel} summary={summary} />

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyScope hasPartner={hasPartner} scope={scope} />
      ) : (
        <TransactionsList transactions={filtered} />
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
      <p className="font-display text-base font-semibold text-ink">
        {!hasPartner
          ? 'Bulan ini masih kosong'
          : scope === 'mine'
            ? 'Kamu belum catat transaksi'
            : 'Pasangan belum catat transaksi'}
      </p>
      <p className="mt-1 text-xs text-ink-soft">
        {!hasPartner || scope === 'mine'
          ? 'Tap Catat di atas untuk mulai.'
          : 'Tunggu pasangan, atau cek tab Aku.'}
      </p>
    </div>
  )
}
