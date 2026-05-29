import Link from 'next/link'
import { Heart, UserPlus, Sparkles } from 'lucide-react'

interface CoupleHeroProps {
  fullName: string
  avatar?: string | null
  daysActive: number
  partner?: {
    name: string
    avatar?: string | null
  } | null
}

const formatPartnerName = (n: string) => n.split(' ')[0]

export function CoupleHero({
  fullName,
  avatar,
  daysActive,
  partner,
}: CoupleHeroProps) {
  const firstName = fullName.split(' ')[0]
  const initial = firstName.charAt(0).toUpperCase()
  const connected = Boolean(partner)

  return (
    <section
      className="relative overflow-hidden rounded-[32px] p-6 shadow-brand-lg animate-fade-up stagger-1"
      style={{
        background: `
          radial-gradient(ellipse at top right, #FFD4DD 0%, transparent 60%),
          radial-gradient(ellipse at bottom left, #FFEDD5 0%, transparent 55%),
          linear-gradient(135deg, #FFE0E7 0%, #FFF5F7 50%, #EDE9FE 100%)
        `,
      }}
    >
      {/* Decorative sparkles */}
      <Sparkles
        className="pointer-events-none absolute right-6 top-6 h-4 w-4 text-brand/40 animate-pulse-soft"
        aria-hidden="true"
      />
      <Sparkles
        className="pointer-events-none absolute left-8 bottom-12 h-3 w-3 text-accent/50 animate-pulse-soft"
        style={{ animationDelay: '-1.5s' }}
        aria-hidden="true"
      />
      <Sparkles
        className="pointer-events-none absolute right-12 bottom-6 h-3 w-3 text-lavender animate-pulse-soft"
        style={{ animationDelay: '-3s' }}
        aria-hidden="true"
      />

      {/* Header label */}
      <div className="relative inline-flex items-center gap-1.5 rounded-full bg-on-brand/70 px-3 py-1 text-[11px] font-medium text-brand backdrop-blur-sm">
        <span className="h-1.5 w-1.5 rounded-full bg-brand animate-pulse-soft" />
        Hari ke-{daysActive} bersama couple.
      </div>

      {/* Greeting */}
      <h1 className="mt-4 font-display text-[34px] leading-[1.05] font-semibold tracking-tight text-ink">
        Halo,{' '}
        <span className="font-script font-normal italic text-brand">
          {firstName}
        </span>
      </h1>
      <p className="mt-1.5 max-w-[280px] text-sm leading-relaxed text-ink-soft">
        {connected
          ? `Hari yang indah bersama ${formatPartnerName(partner!.name)}. Mau ngapain berdua hari ini?`
          : 'Sebuah cerita dimulai. Hubungkan pasanganmu untuk mulai berbagi.'}
      </p>

      {/* Couple avatars + heart pulse */}
      <div className="relative mt-6 flex items-center justify-center gap-2">
        {/* User avatar */}
        <div className="flex flex-col items-center gap-2">
          <div className="rounded-full bg-gradient-to-br from-brand via-brand-light to-accent p-1 shadow-brand">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt={firstName}
                className="h-16 w-16 rounded-full border-[3px] border-on-brand object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-on-brand bg-gradient-to-br from-brand to-brand-light text-lg font-bold text-on-brand">
                {initial}
              </div>
            )}
          </div>
          <span className="text-[11px] font-semibold text-ink">{firstName}</span>
        </div>

        {/* Heart connector */}
        <div className="relative mx-1 flex h-16 w-16 items-center justify-center">
          {/* Pulse rings */}
          <span
            aria-hidden="true"
            className="absolute h-12 w-12 rounded-full bg-brand/15 animate-pulse-soft"
          />
          <span
            aria-hidden="true"
            className="absolute h-9 w-9 rounded-full bg-brand/25 animate-pulse-soft"
            style={{ animationDelay: '-1s' }}
          />
          <Heart
            fill="currentColor"
            className="relative h-7 w-7 text-brand drop-shadow-md animate-float"
            style={{ animationDuration: '3s' }}
          />
        </div>

        {/* Partner avatar / placeholder */}
        <div className="flex flex-col items-center gap-2">
          {partner ? (
            <>
              <div className="rounded-full bg-gradient-to-br from-lavender via-brand-light to-accent p-1 shadow-md">
                {partner.avatar ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={partner.avatar}
                    alt={partner.name}
                    className="h-16 w-16 rounded-full border-[3px] border-on-brand object-cover"
                  />
                ) : (
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-on-brand bg-gradient-to-br from-lavender to-brand-light text-lg font-bold text-on-brand">
                    {partner.name.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>
              <span className="text-[11px] font-semibold text-ink">
                {formatPartnerName(partner.name)}
              </span>
            </>
          ) : (
            <>
              <Link
                href="/couple/connect"
                aria-label="Undang pasangan"
                className="group relative flex h-[72px] w-[72px] items-center justify-center rounded-full border-2 border-dashed border-brand/40 bg-on-brand/50 text-brand backdrop-blur-sm transition-all hover:border-brand hover:bg-brand hover:text-on-brand hover:shadow-brand active:scale-95"
              >
                <UserPlus className="h-6 w-6 transition-transform group-hover:scale-110" />
              </Link>
              <span className="text-[11px] font-medium text-ink-soft">
                Undang dia
              </span>
            </>
          )}
        </div>
      </div>

      {/* CTA */}
      {!connected && (
        <Link
          href="/couple/connect"
          className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-on-brand transition-all hover:bg-ink-soft hover:shadow-md active:scale-[0.98]"
        >
          <Heart className="h-4 w-4 transition-transform group-hover:scale-125" fill="currentColor" />
          Hubungkan dengan pasangan
        </Link>
      )}
    </section>
  )
}
