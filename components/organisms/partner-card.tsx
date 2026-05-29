import Link from 'next/link'
import { Heart, UserPlus, Link2Off } from 'lucide-react'
import { Card } from '@/components/atoms/card'
import { DisconnectPartnerButton } from '@/components/molecules/disconnect-partner-button'
import type { Partner } from '@/lib/db/couples'

interface PartnerCardProps {
  partner: Partner | null
}

export function PartnerCard({ partner }: PartnerCardProps) {
  if (!partner) {
    return (
      <Card className="overflow-hidden">
        <div
          className="p-5"
          style={{
            background:
              'linear-gradient(135deg, #FFE0E7 0%, #FFEDD5 100%)',
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-on-brand text-brand shadow-sm">
              <UserPlus className="h-5 w-5" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">
                Belum terhubung
              </p>
              <p className="text-xs text-ink-soft">
                Hubungkan akun dengan pasanganmu.
              </p>
            </div>
            <Link
              href="/couple/connect"
              className="inline-flex h-9 items-center justify-center rounded-full bg-brand px-4 text-xs font-semibold text-on-brand shadow-brand transition hover:bg-brand-hover active:scale-95"
            >
              Hubungkan
            </Link>
          </div>
        </div>
      </Card>
    )
  }

  const firstName = partner.name.split(' ')[0]
  const initial = firstName.charAt(0).toUpperCase()
  const connectedSince = new Date(partner.connected_at).toLocaleDateString(
    'id-ID',
    { day: 'numeric', month: 'long', year: 'numeric' }
  )

  return (
    <Card className="overflow-hidden">
      <div
        className="relative p-5"
        style={{
          background:
            'linear-gradient(135deg, #FFE0E7 0%, #FFEDD5 60%, #EDE9FE 100%)',
        }}
      >
        <Heart
          fill="currentColor"
          className="pointer-events-none absolute right-3 top-3 h-16 w-16 text-on-brand/40 -rotate-12"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-3">
          <div className="rounded-full bg-gradient-to-br from-brand via-brand-light to-accent p-0.5 shadow-brand">
            {partner.avatar_url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={partner.avatar_url}
                alt={firstName}
                className="h-14 w-14 rounded-full border-[3px] border-on-brand object-cover"
              />
            ) : (
              <div className="flex h-14 w-14 items-center justify-center rounded-full border-[3px] border-on-brand bg-gradient-to-br from-brand to-brand-light text-lg font-bold text-on-brand">
                {initial}
              </div>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-ink-soft">Terhubung dengan</p>
            <p className="truncate text-base font-bold text-ink">
              {partner.name}
            </p>
            <p className="text-[11px] text-ink-soft">{partner.email}</p>
          </div>
        </div>

        <div className="relative mt-4 flex items-center justify-between rounded-2xl bg-on-brand/60 px-3 py-2 backdrop-blur-sm">
          <span className="text-[11px] text-ink-soft">Sejak {connectedSince}</span>
          <DisconnectPartnerButton />
        </div>
      </div>
    </Card>
  )
}
