'use client'

import { useState, useTransition } from 'react'
import { Link2Off, Loader2 } from 'lucide-react'
import { disconnectPartner } from '@/app/actions/couples'
import { ConfirmModal } from '@/components/molecules/confirm-modal'

export function DisconnectPartnerButton() {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleConfirm() {
    startTransition(async () => {
      await disconnectPartner()
    })
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={pending}
        className="inline-flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold text-danger transition hover:bg-danger-soft disabled:opacity-60"
      >
        {pending ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <Link2Off className="h-3 w-3" />
        )}
        {pending ? 'Memutus...' : 'Putuskan'}
      </button>

      <ConfirmModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleConfirm}
        loading={pending}
        title="Putuskan koneksi?"
        description={
          <>
            Setelah putus, kamu <strong>gak bisa lihat lagi</strong>{' '}
            rencana, transaksi, dan momen yang <strong>dibuat pasangan</strong>.
            <br />
            Rencana yang <strong>kamu buat sendiri</strong> tetap aman.
            <br />
            <br />
            Bisa hubungkan lagi nanti dengan tukar kode.
          </>
        }
        confirmLabel="Ya, putuskan"
        cancelLabel="Batal"
        tone="danger"
      />
    </>
  )
}
