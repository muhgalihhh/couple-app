import Link from 'next/link'
import { Mail, Lock, AlertCircle } from 'lucide-react'
import { signInWithGoogle, signInWithPassword } from '@/app/actions/auth'
import { AuthCard } from '@/components/organisms/auth-card'
import { SocialButton } from '@/components/molecules/social-button'
import { FormField } from '@/components/molecules/form-field'
import { Input } from '@/components/atoms/input'
import { Button } from '@/components/atoms/button'
import { Divider } from '@/components/atoms/divider'
import { PasswordInput } from '@/components/molecules/password-input'

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; redirect?: string }>
}) {
  const { error } = await searchParams

  return (
    <AuthCard
      title={
        <>
          Halo,{' '}
          <span className="font-script font-normal text-brand">sayang</span>
          <span className="text-brand"> ♡</span>
        </>
      }
      subtitle="Masuk untuk melanjutkan momen indah bersama pasanganmu."
      footer={
        <>
          Belum punya akun?{' '}
          <Link
            href="/register"
            className="font-semibold text-brand transition hover:text-brand-hover underline-offset-4 hover:underline"
          >
            Daftar di sini
          </Link>
        </>
      }
    >
      {error && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2 rounded-md border border-danger/15 bg-danger-soft/80 px-3.5 py-2.5 text-xs text-danger animate-fade-up backdrop-blur"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <form action={signInWithPassword} className="space-y-4">
        <FormField label="Email">
          {(id) => (
            <Input
              id={id}
              type="email"
              name="email"
              placeholder="namamu@email.com"
              autoComplete="email"
              required
              leftIcon={<Mail className="h-4 w-4" />}
            />
          )}
        </FormField>

        <FormField
          label="Password"
          trailing={
            <Link
              href="/forgot-password"
              className="font-medium text-brand transition hover:text-brand-hover hover:underline underline-offset-2"
            >
              Lupa?
            </Link>
          }
        >
          {(id) => (
            <PasswordInput
              id={id}
              name="password"
              placeholder="••••••••"
              autoComplete="current-password"
              required
              leftIcon={<Lock className="h-4 w-4" />}
            />
          )}
        </FormField>

        <Button type="submit" size="lg" fullWidth className="mt-3">
          Masuk
        </Button>
      </form>

      <div className="my-6">
        <Divider label="atau" />
      </div>

      <form action={signInWithGoogle}>
        <SocialButton provider="google" />
      </form>
    </AuthCard>
  )
}
