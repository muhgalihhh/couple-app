import { type ReactNode } from 'react'
import { Logo } from '@/components/atoms/logo'

interface AuthCardProps {
  title: ReactNode
  subtitle?: ReactNode
  children: ReactNode
  footer?: ReactNode
}

export function AuthCard({ title, subtitle, children, footer }: AuthCardProps) {
  return (
    <div className="relative w-full max-w-[420px]">
      {/* Outer glow behind card */}
      <div
        aria-hidden="true"
        className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-brand-light/20 via-transparent to-accent/20 blur-2xl"
      />

      <div className="glass animate-scale-in rounded-[32px] border border-on-brand/40 px-7 py-9 shadow-lg">
        <div className="mb-7 flex flex-col items-center gap-4 animate-fade-up stagger-1">
          <Logo size="lg" showWordmark={false} />
          <div className="space-y-1.5 text-center">
            <h1 className="font-display text-[30px] leading-[1.1] font-semibold text-ink tracking-tight">
              {title}
            </h1>
            {subtitle && (
              <p className="text-sm leading-relaxed text-ink-soft">{subtitle}</p>
            )}
          </div>
        </div>

        <div className="animate-fade-up stagger-2">{children}</div>
      </div>

      {footer && (
        <div className="mt-6 text-center text-sm text-ink-soft animate-fade-up stagger-4">
          {footer}
        </div>
      )}
    </div>
  )
}
