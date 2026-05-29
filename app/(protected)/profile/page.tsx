import Link from 'next/link'
import {
  Bell,
  Lock,
  HelpCircle,
  LogOut,
  ChevronRight,
  Check,
  AlertCircle,
  Mail,
  User as UserIcon,
  Sparkles,
  Shield,
  Heart,
} from 'lucide-react'
import { createClient } from '@/utils/supabase/server'
import { signOut } from '@/app/actions/auth'
import { updateProfile } from '@/app/actions/profile'
import { getPartner } from '@/lib/db/couples'
import { Card } from '@/components/atoms/card'
import { Button } from '@/components/atoms/button'
import { Input } from '@/components/atoms/input'
import { FormField } from '@/components/molecules/form-field'
import { AvatarUploader } from '@/components/molecules/avatar-uploader'
import { PartnerCard } from '@/components/organisms/partner-card'

export default async function ProfilePage({
  searchParams,
}: {
  searchParams: Promise<{ updated?: string; error?: string }>
}) {
  const { updated, error } = await searchParams

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const partner = await getPartner()

  const fullName: string =
    user.user_metadata?.full_name ?? user.email?.split('@')[0] ?? 'Sayang'
  const avatar: string | undefined = user.user_metadata?.avatar_url
  const joinedAt = user.created_at
    ? new Date(user.created_at).toLocaleDateString('id-ID', {
        month: 'long',
        year: 'numeric',
      })
    : null

  return (
    <div className="space-y-6 pt-4">
      {/* === Hero: Avatar + Identity === */}
      <section className="relative animate-fade-up stagger-1">
        <Card className="relative overflow-hidden p-6 text-center">
          {/* Background flourish */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                'radial-gradient(ellipse at top, #FFE0E7 0%, transparent 70%)',
            }}
          />

          <AvatarUploader currentAvatar={avatar} fullName={fullName} />

          <h1 className="mt-4 text-xl font-bold text-ink">{fullName}</h1>
          <p className="mt-0.5 text-sm text-ink-soft">{user.email}</p>

          {joinedAt && (
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1 text-[11px] font-medium text-brand">
              <Sparkles className="h-3 w-3" /> Bergabung sejak {joinedAt}
            </div>
          )}
        </Card>
      </section>

      {/* === Flash Banner === */}
      {updated && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-2xl border border-success/15 bg-success-soft px-4 py-3 text-sm text-success animate-fade-up"
        >
          <Check className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            {updated === 'avatar'
              ? 'Foto profil berhasil diubah.'
              : updated === 'disconnect'
                ? 'Koneksi dengan pasangan diputus.'
                : 'Profil berhasil diperbarui.'}
          </span>
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-2xl border border-danger/15 bg-danger-soft px-4 py-3 text-sm text-danger animate-fade-up"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      {/* === Edit Profile Form === */}
      <section className="animate-fade-up stagger-2">
        <SectionHeader title="Edit profil" />
        <Card className="p-5">
          <form action={updateProfile} className="space-y-4">
            <FormField label="Nama lengkap">
              {(id) => (
                <Input
                  id={id}
                  name="full_name"
                  defaultValue={fullName}
                  placeholder="Nama panggilan kamu"
                  required
                  minLength={2}
                  leftIcon={<UserIcon className="h-4 w-4" />}
                />
              )}
            </FormField>

            <FormField
              label="Email"
              helper="Email tidak bisa diubah lewat halaman ini."
            >
              {(id) => (
                <Input
                  id={id}
                  type="email"
                  defaultValue={user.email ?? ''}
                  disabled
                  leftIcon={<Mail className="h-4 w-4" />}
                />
              )}
            </FormField>

            <Button type="submit" size="md" fullWidth className="mt-2">
              Simpan perubahan
            </Button>
          </form>
        </Card>
      </section>

      {/* === Hubungan === */}
      <section className="animate-fade-up stagger-3">
        <SectionHeader title="Hubungan" />
        <PartnerCard partner={partner} />
      </section>

      {/* === Pengaturan List === */}
      <section className="animate-fade-up stagger-4">
        <SectionHeader title="Pengaturan" />
        <Card className="divide-y divide-line overflow-hidden">
          <SettingRow
            icon={<Bell className="h-4.5 w-4.5" />}
            tone="brand"
            title="Notifikasi"
            description="Kelola pengingat & notifikasi"
          />
          <SettingRow
            icon={<Lock className="h-4.5 w-4.5" />}
            tone="info"
            title="Privasi & keamanan"
            description="Ubah password, sesi aktif"
          />
          <SettingRow
            icon={<Shield className="h-4.5 w-4.5" />}
            tone="success"
            title="Data & ekspor"
            description="Unduh atau hapus data kamu"
          />
          <SettingRow
            icon={<HelpCircle className="h-4.5 w-4.5" />}
            tone="accent"
            title="Bantuan"
            description="FAQ & kontak dukungan"
          />
        </Card>
      </section>

      {/* === Logout === */}
      <section className="animate-fade-up stagger-5 pt-2">
        <form action={signOut}>
          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2 rounded-full border border-danger/20 bg-danger-soft px-6 py-3.5 text-sm font-semibold text-danger transition-all hover:bg-danger hover:text-on-brand hover:shadow-md active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-danger focus-visible:ring-offset-2"
          >
            <LogOut className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
            Keluar dari akun
          </button>
        </form>

        <p className="mt-4 text-center text-[11px] text-ink-muted">
          couple. v0.1.0 — Made with ♡
        </p>
      </section>
    </div>
  )
}

function SectionHeader({ title }: { title: string }) {
  return (
    <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-ink-soft">
      {title}
    </h2>
  )
}

function SettingRow({
  icon,
  title,
  description,
  tone,
  href = '#',
}: {
  icon: React.ReactNode
  title: string
  description: string
  tone: 'brand' | 'info' | 'success' | 'accent'
  href?: string
}) {
  const tones = {
    brand: 'bg-brand-soft text-brand',
    info: 'bg-info-soft text-info',
    success: 'bg-success-soft text-success',
    accent: 'bg-accent-soft text-accent',
  }
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 px-5 py-3.5 transition hover:bg-brand-softer"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${tones[tone]} transition group-hover:scale-105`}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink">{title}</p>
        <p className="truncate text-xs text-ink-soft">{description}</p>
      </div>
      <ChevronRight className="h-4 w-4 shrink-0 text-ink-muted transition group-hover:translate-x-0.5 group-hover:text-brand" />
    </Link>
  )
}
