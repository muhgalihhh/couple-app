'use client'

import { useState, useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { deleteMemory } from '@/app/actions/memories'
import { ConfirmModal } from '@/components/molecules/confirm-modal'

export function DeleteMemoryButton({ id }: { id: string }) {
  const [open, setOpen] = useState(false)
  const [pending, startTransition] = useTransition()

  function handleConfirm() {
    startTransition(async () => {
      await deleteMemory(id)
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
        {pending ? 'Menghapus...' : 'Hapus momen'}
      </button>

      <ConfirmModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={handleConfirm}
        loading={pending}
        title="Hapus momen ini?"
        description="Foto juga ikut terhapus permanen dari storage."
        confirmLabel="Ya, hapus"
        tone="danger"
      />
    </>
  )
}
