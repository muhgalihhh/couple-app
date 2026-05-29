'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Calendar, Wallet, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { href: '/dashboard', label: 'Beranda', icon: Home },
  { href: '/date-plans', label: 'Kencan', icon: Calendar },
  { href: '/finances', label: 'Keuangan', icon: Wallet },
  { href: '/profile', label: 'Profil', icon: User },
]

export function BottomNav() {
  const pathname = usePathname()

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <nav
        aria-label="Navigasi utama"
        className="pointer-events-auto glass relative w-full max-w-[420px] rounded-full border border-on-brand/50 shadow-lg"
      >
        <ul className="grid grid-cols-4 items-center px-2 py-2">
          {items.map(({ href, label, icon: Icon }) => {
            const active =
              pathname === href ||
              (href !== '/dashboard' && pathname?.startsWith(href))
            return (
              <li key={href} className="flex justify-center">
                <Link
                  href={href}
                  className={cn(
                    'group relative flex h-12 flex-col items-center justify-center rounded-full px-3 transition-all duration-300',
                    active && 'w-full bg-brand text-on-brand shadow-brand'
                  )}
                >
                  <span
                    className={cn(
                      'flex items-center gap-2 transition-all duration-300',
                      !active && 'text-ink-soft group-hover:text-brand'
                    )}
                  >
                    <Icon
                      className={cn(
                        'transition-all duration-300',
                        active ? 'h-5 w-5' : 'h-5 w-5'
                      )}
                      strokeWidth={active ? 2.4 : 2}
                    />
                    <span
                      className={cn(
                        'overflow-hidden text-xs font-semibold transition-all duration-300',
                        active ? 'max-w-[80px] opacity-100' : 'max-w-0 opacity-0'
                      )}
                    >
                      {label}
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </div>
  )
}
