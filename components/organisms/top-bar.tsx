import Link from 'next/link'
import { Bell } from 'lucide-react'

interface TopBarProps {
  user: {
    email?: string | null
    user_metadata?: { full_name?: string; avatar_url?: string }
  }
}

export function TopBar({ user }: TopBarProps) {
  const fullName =
    user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'Sayang'
  const firstName = fullName.split(' ')[0]
  const avatar = user.user_metadata?.avatar_url
  const initial = firstName.charAt(0).toUpperCase()

  return (
    <header className="sticky top-0 z-20 glass animate-fade-up">
      <div className="mx-auto flex w-full max-w-[480px] items-center justify-between px-5 py-3.5">
        <Link href="/profile" className="flex items-center gap-3 group">
          {avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatar}
              alt={firstName}
              className="h-11 w-11 rounded-full border-2 border-on-brand object-cover shadow-sm transition group-hover:scale-105"
            />
          ) : (
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-light text-sm font-semibold text-on-brand shadow-brand transition group-hover:scale-105">
              {initial}
            </div>
          )}
          <div className="leading-tight">
            <p className="text-[11px] text-ink-soft">Selamat datang</p>
            <p className="text-sm font-semibold text-ink">{firstName}</p>
          </div>
        </Link>

        <button
          type="button"
          aria-label="Notifikasi"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-on-brand/60 text-ink-soft transition hover:bg-on-brand hover:text-brand hover:shadow-sm backdrop-blur"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-brand ring-2 ring-page animate-pulse-soft" />
        </button>
      </div>
    </header>
  )
}
