import { notFound, redirect } from 'next/navigation'
import { AlertCircle } from 'lucide-react'
import { getTransaction } from '@/lib/db/finances'
import { getPartner } from '@/lib/db/couples'
import { updateTransaction } from '@/app/actions/finances'
import { ScreenHeader } from '@/components/organisms/screen-header'
import { TransactionForm } from '@/components/organisms/transaction-form'
import { DeleteTransactionButton } from '@/components/molecules/delete-transaction-button'

export default async function EditTransactionPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<{ error?: string }>
}) {
  const { id } = await params
  const { error } = await searchParams
  const tx = await getTransaction(id)
  if (!tx) notFound()

  // Partner tidak boleh edit catatan partner — redirect
  if (!tx.is_mine) {
    redirect('/finances?error=Tidak+bisa+edit+catatan+pasangan')
  }

  const partner = await getPartner()
  const update = updateTransaction.bind(null, id)

  return (
    <div className="space-y-5 pb-4">
      <ScreenHeader
        back="/finances"
        title="Edit transaksi"
        subtitle={tx.description ?? 'Ubah detail catatan'}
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
        action={update}
        submitLabel="Simpan perubahan"
        hasPartner={Boolean(partner)}
        initial={{
          type: tx.type,
          amount: tx.amount,
          category: tx.category,
          description: tx.description,
          date: tx.date,
          shared: tx.shared,
        }}
      />

      <div className="pt-2">
        <DeleteTransactionButton id={tx.id} />
      </div>
    </div>
  )
}
