import { AlertCircle } from 'lucide-react'
import { createTransaction } from '@/app/actions/finances'
import { getPartner } from '@/lib/db/couples'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { TransactionForm } from '@/components/organisms/transaction-form'

export default async function NewTransactionPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error } = await searchParams
  const partner = await getPartner()

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/finances"
        title="Catat transaksi"
        subtitle={
          partner
            ? `Berdua dengan ${partner.name.split(' ')[0]}`
            : 'Lacak pengeluaran & pemasukan'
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

      <TransactionForm
        action={createTransaction}
        submitLabel="Simpan transaksi"
        hasPartner={Boolean(partner)}
      />
    </div>
  )
}
