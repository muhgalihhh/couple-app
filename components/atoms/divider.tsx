import { type ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface DividerProps {
  label?: ReactNode
  className?: string
}

export function Divider({ label, className }: DividerProps) {
  if (!label) {
    return <hr className={cn('border-t border-line', className)} />
  }

  return (
    <div className={cn('flex items-center gap-3', className)} role="separator">
      <div className="h-px flex-1 bg-line" />
      <span className="text-xs font-medium text-ink-muted uppercase tracking-wider">
        {label}
      </span>
      <div className="h-px flex-1 bg-line" />
    </div>
  )
}
