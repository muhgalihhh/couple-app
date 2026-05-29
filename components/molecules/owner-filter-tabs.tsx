'use client'

import { cn } from '@/lib/utils'

export type OwnerScope = 'mine' | 'partner'

interface OwnerFilterTabsProps {
  value: OwnerScope
  onChange: (scope: OwnerScope) => void
  myCount?: number
  partnerCount?: number
  myAvatar?: string | null
  myName?: string
  partnerAvatar?: string | null
  partnerName?: string
  /** Override label kalau mau lebih spesifik (mis. "Aku tulis" / "Pasangan tulis") */
  myLabel?: string
  partnerLabel?: string
  className?: string
}

export function OwnerFilterTabs({
  value,
  onChange,
  myCount,
  partnerCount,
  myAvatar,
  myName = 'Aku',
  partnerAvatar,
  partnerName = 'Pasangan',
  myLabel,
  partnerLabel,
  className,
}: OwnerFilterTabsProps) {
  return (
    <div
      className={cn(
        'inline-flex w-full gap-1 rounded-full bg-surface-soft p-1 shadow-xs',
        className
      )}
    >
      <Tab
        active={value === 'mine'}
        onClick={() => onChange('mine')}
        avatar={myAvatar}
        name={myLabel ?? myName}
        avatarInitialName={myName}
        count={myCount}
      />
      <Tab
        active={value === 'partner'}
        onClick={() => onChange('partner')}
        avatar={partnerAvatar}
        name={partnerLabel ?? partnerName}
        avatarInitialName={partnerName}
        count={partnerCount}
      />
    </div>
  )
}

function Tab({
  active,
  onClick,
  avatar,
  name,
  avatarInitialName,
  count,
}: {
  active: boolean
  onClick: () => void
  avatar?: string | null
  name: string
  /** Nama yang dipakai untuk initial avatar (kalau label override) */
  avatarInitialName?: string
  count?: number
}) {
  const initial = (avatarInitialName ?? name).charAt(0).toUpperCase()

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-all',
        active
          ? 'bg-on-brand text-brand shadow-sm'
          : 'text-ink-soft hover:text-ink'
      )}
    >
      {avatar ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatar}
          alt={name}
          className={cn(
            'h-4 w-4 shrink-0 rounded-full border object-cover',
            active ? 'border-brand' : 'border-line-strong'
          )}
        />
      ) : (
        <span
          className={cn(
            'flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[8px] font-bold',
            active ? 'bg-brand text-on-brand' : 'bg-ink-muted text-on-brand'
          )}
        >
          {initial}
        </span>
      )}
      <span className="truncate">{name}</span>
      {typeof count === 'number' && (
        <span
          className={cn(
            'ml-0.5 rounded-full px-1.5 text-[10px] font-bold tabular-nums',
            active ? 'bg-brand-soft text-brand' : 'bg-surface-sunken text-ink-muted'
          )}
        >
          {count}
        </span>
      )}
    </button>
  )
}
