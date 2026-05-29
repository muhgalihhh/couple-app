import Link from 'next/link'
import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

type Tone = 'pink' | 'lavender' | 'peach' | 'info'

const tones: Record<Tone, { bg: string; icon: string }> = {
  pink: {
    bg: 'from-brand-soft via-brand-softer to-on-brand',
    icon: 'bg-brand text-on-brand shadow-brand',
  },
  lavender: {
    bg: 'from-lavender-soft via-lavender-soft/50 to-on-brand',
    icon: 'bg-lavender text-on-brand',
  },
  peach: {
    bg: 'from-accent-soft via-accent-soft/40 to-on-brand',
    icon: 'bg-accent text-on-brand',
  },
  info: {
    bg: 'from-info-soft via-info-soft/40 to-on-brand',
    icon: 'bg-info text-on-brand',
  },
}

interface QuickActionCardProps {
  href: string
  icon: ReactNode
  label: string
  hint?: string
  tone?: Tone
  className?: string
}

export function QuickActionCard({
  href,
  icon,
  label,
  hint,
  tone = 'pink',
  className,
}: QuickActionCardProps) {
  const t = tones[tone]
  return (
    <Link
      href={href}
      className={cn(
        'group relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2',
        t.bg,
        className
      )}
    >
      {/* decorative orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-on-brand/40 blur-2xl transition-all duration-300 group-hover:bg-on-brand/60"
      />

      <div
        className={cn(
          'relative flex h-11 w-11 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3',
          t.icon
        )}
      >
        {icon}
      </div>

      <div className="relative">
        <p className="text-sm font-bold leading-tight text-ink">{label}</p>
        {hint && (
          <p className="mt-0.5 text-[11px] text-ink-soft">{hint}</p>
        )}
      </div>
    </Link>
  )
}
