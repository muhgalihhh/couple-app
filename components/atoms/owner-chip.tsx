import { cn } from '@/lib/utils'

interface OwnerChipProps {
  name: string
  avatar?: string | null
  className?: string
}

/**
 * Mini chip untuk indikasi siapa pembuat sebuah item (plan, transaksi, dll).
 * Hanya ditampilkan kalau bukan milik user yang sedang login.
 */
export function OwnerChip({ name, avatar, className }: OwnerChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full bg-lavender-soft px-1.5 py-0.5 text-[10px] font-medium text-info',
        className
      )}
      title={`Dibuat oleh ${name}`}
    >
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={name}
          className="h-3 w-3 rounded-full border border-on-brand object-cover"
        />
      ) : (
        <span className="flex h-3 w-3 items-center justify-center rounded-full bg-info text-[8px] font-bold text-on-brand">
          {name.charAt(0).toUpperCase()}
        </span>
      )}
      {name}
    </span>
  )
}
