import Link from 'next/link'
import {
  Calendar,
  Wallet,
  MessageCircle,
  Camera,
  ImagePlus,
  Quote,
  Heart,
} from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { getPartner } from '@/lib/db/couples'
import { getLatestMemory } from '@/lib/db/memories'
import { CoupleHero } from '@/components/organisms/couple-hero'
import { QuickActionCard } from '@/components/molecules/quick-action-card'
import { MoodSelector } from '@/components/molecules/mood-selector'
import { PolaroidFrame } from '@/components/atoms/polaroid-frame'
import { formatDateID } from '@/lib/utils'

const dailyQuotes = [
  { text: 'Cinta tumbuh dari kesabaran dan saling memahami.', tag: 'Refleksi' },
  { text: 'Hari kecil bersamamu lebih berarti dari liburan terindah.', tag: 'Syukur' },
  { text: 'Tidak perlu kata sempurna untuk hati yang tulus.', tag: 'Ketulusan' },
  { text: 'Kebersamaan adalah hadiah, bukan beban.', tag: 'Perspektif' },
  { text: 'Cinta sejati selalu memberi ruang untuk tumbuh.', tag: 'Kepercayaan' },
  { text: 'Hari ini, kita tulis halaman baru.', tag: 'Hari baru' },
  { text: 'Bersama, kita lebih dari sekadar dua.', tag: 'Kebersamaan' },
]

function dayOfYear() {
  const now = new Date()
  const start = new Date(now.getFullYear(), 0, 0)
  return Math.floor((now.getTime() - start.getTime()) / 86400000)
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ connected?: string }>
}) {
  const { connected } = await searchParams

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  const partner = await getPartner()
  const latestMemory = await getLatestMemory()

  const fullName =
    user?.user_metadata?.full_name ?? user?.email?.split('@')[0] ?? 'Sayang'
  const avatar: string | undefined = user?.user_metadata?.avatar_url

  // Hitung "Hari ke-N bersama" — pakai connected_at kalau ada partner,
  // kalau belum pakai account created_at
  const baseDate = partner?.connected_at ?? user?.created_at
  const daysActive = baseDate
    ? Math.max(
        1,
        Math.floor(
          (Date.now() - new Date(baseDate).getTime()) / 86400000
        ) + 1
      )
    : 1

  const today = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  const quote = dailyQuotes[dayOfYear() % dailyQuotes.length]

  return (
    <div className="space-y-6 pt-4 pb-2">
      {/* Connection success banner */}
      {connected === '1' && partner && (
        <div
          role="status"
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-brand-soft via-on-brand to-accent-soft px-4 py-3 shadow-sm animate-fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-on-brand shadow-brand animate-pulse-soft">
              <Heart className="h-4 w-4" fill="currentColor" />
            </div>
            <p className="text-sm font-medium text-ink">
              Berhasil terhubung dengan{' '}
              <strong className="text-brand">{partner.name}</strong> ♡
            </p>
          </div>
        </div>
      )}

      {/* Couple Hero */}
      <CoupleHero
        fullName={fullName}
        avatar={avatar}
        daysActive={daysActive}
        partner={
          partner
            ? { name: partner.name, avatar: partner.avatar_url }
            : null
        }
      />

      {/* Polaroid Memory */}
      <section className="animate-fade-up stagger-2">
        <SectionLabel
          title={latestMemory ? 'Momen terbaru' : 'Momen hari ini'}
          action="Lihat semua"
          href="/gallery"
        />
        <div className="px-4">
          {latestMemory ? (
            <Link
              href={`/gallery/${latestMemory.id}`}
              className="block"
            >
              <PolaroidFrame
                tilt="left"
                caption={latestMemory.caption ?? 'Tap untuk lihat'}
                meta={formatDateID(latestMemory.taken_at, {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={latestMemory.image_url}
                  alt={latestMemory.caption ?? 'Momen'}
                  className="h-full w-full object-cover"
                />
              </PolaroidFrame>
            </Link>
          ) : (
            <Link href="/gallery/new" className="block">
              <PolaroidFrame
                tilt="left"
                caption="Tambah momen pertama kalian ✨"
                meta={today}
              >
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-brand-soft via-on-brand to-accent-soft">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-on-brand text-brand shadow-md">
                    <ImagePlus className="h-6 w-6" />
                  </div>
                  <p className="px-6 text-center text-xs text-ink-soft">
                    Upload foto pertama untuk memulai galeri momen kalian.
                  </p>
                </div>
              </PolaroidFrame>
            </Link>
          )}
        </div>
      </section>

      {/* Quick Actions */}
      <section className="animate-fade-up stagger-3">
        <SectionLabel title="Mau ngapain?" />
        <div className="grid grid-cols-2 gap-3">
          <QuickActionCard
            href="/date-plans"
            icon={<Calendar className="h-5 w-5" />}
            label="Rencana Kencan"
            hint="Susun ide berdua"
            tone="pink"
          />
          <QuickActionCard
            href="/finances"
            icon={<Wallet className="h-5 w-5" />}
            label="Dompet Berdua"
            hint="Lacak budget"
            tone="lavender"
          />
          <QuickActionCard
            href="/notes"
            icon={<MessageCircle className="h-5 w-5" />}
            label="Catatan Cinta"
            hint="Tulis kata manis"
            tone="peach"
          />
          <QuickActionCard
            href="/gallery"
            icon={<Camera className="h-5 w-5" />}
            label="Galeri Momen"
            hint="Simpan kenangan"
            tone="info"
          />
        </div>
      </section>

      {/* Mood */}
      <section className="animate-fade-up stagger-4">
        <MoodSelector />
      </section>

      {/* Inspiration */}
      <section className="animate-fade-up stagger-5">
        <div
          className="relative overflow-hidden rounded-[28px] p-6 shadow-sm"
          style={{
            background:
              'linear-gradient(135deg, #EDE9FE 0%, #FFE0E7 100%)',
          }}
        >
          <Quote
            className="absolute right-4 top-4 h-16 w-16 text-on-brand/60 rotate-180"
            aria-hidden="true"
          />
          <div className="relative">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-brand">
              ✦ Renungan hari ini
            </span>
            <p className="mt-3 font-display text-xl leading-snug italic text-ink">
              &ldquo;{quote.text}&rdquo;
            </p>
            <div className="mt-4 flex items-center gap-2">
              <div className="h-px w-6 bg-ink-soft/40" />
              <span className="text-[11px] font-medium text-ink-soft">
                {quote.tag}
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

function SectionLabel({
  title,
  action,
  href,
}: {
  title: string
  action?: string
  href?: string
}) {
  return (
    <div className="mb-3 flex items-end justify-between px-1">
      <h2 className="text-sm font-bold uppercase tracking-wider text-ink-soft">
        {title}
      </h2>
      {action && href && (
        <a
          href={href}
          className="text-xs font-semibold text-brand transition hover:text-brand-hover hover:underline"
        >
          {action} →
        </a>
      )}
    </div>
  )
}
