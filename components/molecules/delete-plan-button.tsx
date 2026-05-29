'use client'

import { useState, useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { deleteDatePlan } from '@/app/actions/date-plans'
import { ConfirmModal } from '@/components/molecules/confirm-modal'

export function DeletePlanButton({ planId }: { planId: string }) {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleConfirm() {
    startTransition(async () => {
      await deleteDatePlan(planId)
      // Redirect dilakukan server action — modal auto unmount setelah navigasi
    })
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        disabled={pending}
        className="group flex w-full items-center justify-center gap-2 rounded-full border border-danger/20 bg-danger-soft px-6 py-3 text-sm font-semibold text-danger transition hover:bg-danger hover:text-on-brand hover:shadow-md active:scale-[0.98] disabled:opacity-60"
      >
        <Trash2 className="h-4 w-4" />
        {pending ? 'Menghapus...' : 'Hapus rencana'}
      </button>

      <ConfirmModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleConfirm}
        loading={pending}
        title="Hapus rencana ini?"
        description={
          <>
            Semua aktivitas di dalamnya ikut terhapus.
            <br />
            Aksi ini <strong>tidak bisa dibatalkan</strong>.
          </>
        }
        confirmLabel="Ya, hapus"
        cancelLabel="Batal"
        tone="danger"
      />
    </>
  )
}
