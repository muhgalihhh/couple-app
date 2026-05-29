import Link from 'next/link'
import { Heart, UserPlus, Sparkles, ArrowRight } from 'lucide-react'

interface PartnerRequiredStateProps {
  /** Title yang ditampilkan, mis. "Fitur Kencan" */
  feature: string
  /** Deskripsi singkat kenapa butuh pasangan */
  description?: string
  /** Nama user (untuk personalisasi) */
  userName?: string
  /** Avatar user */
  userAvatar?: string | null
  /** Path tujuan tombol bypass (opsional). Kalau di-set, akan muncul "Lanjut sendiri" */
  bypassHref?: string
  bypassLabel?: string
}

export function PartnerRequiredState({
  feature,
  description = 'Fitur ini paling seru kalau dilakukan berdua. Undang pasanganmu dulu yuk.',
  userName,
  userAvatar,
  bypassHref,
  bypassLabel = 'Lanjut sendiri dulu',
}: PartnerRequiredStateProps) {
  const initial = userName?.charAt(0).toUpperCase() ?? '?'

  return (
    <div className="flex flex-col items-center gap-6 rounded-3xl bg-surface p-6 text-center shadow-md animate-fade-up">
      {/* Avatars visualization */}
      <div className="relative flex items-center justify-center gap-2 pt-4">
        <Sparkles
          className="absolute -top-1 left-4 h-4 w-4 text-accent animate-pulse-soft"
          aria-hidden="true"
        />
        <Sparkles
          className="absolute -top-2 right-4 h-3 w-3 text-brand-light animate-pulse-soft"
          style={{ animationDelay: '-1.5s' }}
          aria-hidden="true"
        />

        {/* User avatar */}
        <div className="rounded-full bg-gradient-to-br from-brand via-brand-light to-accent p-1 shadow-brand">
          {userAvatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={userAvatar}
              alt={userName ?? 'Kamu'}
              className="h-16 w-16 rounded-full border-[3px] border-on-brand object-cover"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-on-brand bg-gradient-to-br from-brand to-brand-light text-lg font-bold text-on-brand">
              {initial}
            </div>
          )}
        </div>

        {/* Dashed connector + heart */}
        <div className="relative mx-1 flex h-16 w-16 items-center justify-center">
          <svg
            className="absolute h-full w-full"
            viewBox="0 0 64 64"
            aria-hidden="true"
          >
            <path
              d="M 4 32 Q 32 16 60 32"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="3 4"
              fill="none"
              className="text-line-strong"
            />
          </svg>
          <Heart
            className="relative h-6 w-6 text-brand-light animate-float"
            fill="currentColor"
            style={{ animationDuration: '3s' }}
          />
        </div>

        {/* Empty partner slot */}
        <div className="flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-dashed border-brand/40 bg-brand-softer text-brand">
          <UserPlus className="h-6 w-6" />
        </div>
      </div>

      {/* Text */}
      <div className="space-y-2">
        <h2 className="font-display text-xl font-semibold leading-tight text-ink">
          Cari pasanganmu dulu
        </h2>
        <p className="mx-auto max-w-[280px] text-sm leading-relaxed text-ink-soft">
          {feature ? <strong className="text-ink">{feature}</strong> : null}
          {feature ? ' — ' : ''}
          {description}
        </p>
      </div>

      {/* CTA */}
      <Link
        href="/couple/connect"
        className="group inline-flex w-full max-w-[280px] items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover hover:shadow-brand-lg active:scale-[0.98]"
      >
        <Heart className="h-4 w-4" fill="currentColor" />
        Cari pasangan
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>

      {bypassHref && (
        <Link
          href={bypassHref}
          className="text-xs font-medium text-ink-soft underline-offset-2 hover:text-brand hover:underline"
        >
          {bypassLabel}
        </Link>
      )}
    </div>
  )
}
