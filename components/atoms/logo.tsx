import { cn } from '@/lib/utils'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showWordmark?: boolean
  className?: string
}

const sizes = {
  sm: { box: 'h-8 w-8', icon: 'h-4 w-4', text: 'text-base' },
  md: { box: 'h-12 w-12', icon: 'h-6 w-6', text: 'text-xl' },
  lg: { box: 'h-16 w-16', icon: 'h-8 w-8', text: 'text-2xl' },
  xl: { box: 'h-20 w-20', icon: 'h-10 w-10', text: 'text-3xl' },
}

export function Logo({ size = 'md', showWordmark = true, className }: LogoProps) {
  const s = sizes[size]

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      <div
        className={cn(
          'inline-flex items-center justify-center rounded-xl bg-brand text-on-brand shadow-brand',
          s.box
        )}
      >
        <HeartGlyph className={s.icon} />
      </div>
      {showWordmark && (
        <span className={cn('font-bold tracking-tight text-ink', s.text)}>
          couple
          <span className="text-brand">.</span>
        </span>
      )}
    </div>
  )
}

function HeartGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.4C1 8.1 3.2 4.5 6.8 4.5c2 0 3.7 1.1 4.7 2.7l.5.7.5-.7c1-1.6 2.7-2.7 4.7-2.7 3.6 0 5.8 3.6 4.4 7.1C19.5 16.4 12 21 12 21z" />
    </svg>
  )
}
