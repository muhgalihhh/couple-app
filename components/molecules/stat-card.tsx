import { type ReactNode } from 'react'
import { Card } from '@/components/atoms/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: ReactNode
  label: string
  value: ReactNode
  helper?: ReactNode
  tone?: 'brand' | 'accent' | 'success' | 'info'
  className?: string
}

const tones = {
  brand: 'bg-brand-soft text-brand',
  accent: 'bg-accent-soft text-accent',
  success: 'bg-success-soft text-success',
  info: 'bg-info-soft text-info',
}

export function StatCard({
  icon,
  label,
  value,
  helper,
  tone = 'brand',
  className,
}: StatCardProps) {
  return (
    <Card className={cn('flex flex-col gap-3 p-5', className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-ink-soft">{label}</span>
        <span
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-md',
            tones[tone]
          )}
        >
          {icon}
        </span>
      </div>
      <div>
        <div className="text-3xl font-semibold tracking-tight text-ink">
          {value}
        </div>
        {helper && (
          <div className="mt-1 text-xs text-ink-muted">{helper}</div>
        )}
      </div>
    </Card>
  )
}
