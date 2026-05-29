import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { type ReactNode } from 'react'

interface ScreenHeaderProps {
  back?: string
  title: ReactNode
  subtitle?: ReactNode
  actions?: ReactNode
}

export function ScreenHeader({
  back,
  title,
  subtitle,
  actions,
}: ScreenHeaderProps) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3 pt-3">
      <div className="flex min-w-0 items-start gap-3">
        {back && (
          <Link
            href={back}
            className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface text-ink-soft shadow-sm transition hover:bg-brand hover:text-on-brand hover:shadow-brand"
            aria-label="Kembali"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
        )}
        <div className="min-w-0">
          <h1 className="font-display text-2xl font-semibold leading-tight tracking-tight text-ink">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-0.5 truncate text-xs text-ink-soft">{subtitle}</p>
          )}
        </div>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}
