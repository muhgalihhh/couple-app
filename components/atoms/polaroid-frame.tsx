import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface PolaroidFrameProps {
  children: ReactNode
  caption?: ReactNode
  meta?: ReactNode
  tilt?: 'left' | 'right' | 'none'
  tape?: boolean
  className?: string
}

const tilts = {
  left: '-rotate-[2.5deg]',
  right: 'rotate-[2deg]',
  none: 'rotate-0',
}

export function PolaroidFrame({
  children,
  caption,
  meta,
  tilt = 'left',
  tape = true,
  className,
}: PolaroidFrameProps) {
  return (
    <div
      className={cn(
        'relative bg-surface p-3 shadow-lg transition-transform duration-300 hover:rotate-0 hover:scale-[1.02]',
        tilts[tilt],
        className
      )}
      style={{ boxShadow: '0 20px 40px -12px rgb(45 49 66 / 0.18), 0 4px 8px -2px rgb(45 49 66 / 0.06)' }}
    >
      {tape && (
        <span
          aria-hidden="true"
          className="absolute -top-3 left-1/2 z-10 h-6 w-16 -translate-x-1/2 -rotate-3 bg-brand-soft/60 backdrop-blur-sm"
          style={{ clipPath: 'polygon(2% 0, 98% 0, 100% 100%, 0 100%)' }}
        />
      )}

      <div className="relative aspect-square overflow-hidden bg-surface-soft">
        {children}
      </div>

      <div className="px-1 pb-1 pt-3">
        {caption && (
          <p className="font-script text-lg leading-tight text-ink">
            {caption}
          </p>
        )}
        {meta && (
          <p className="mt-1 text-[10px] uppercase tracking-wider text-ink-soft">
            {meta}
          </p>
        )}
      </div>
    </div>
  )
}
