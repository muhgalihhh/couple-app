import { createClient } from '@/utils/supabase/server'
import { redirect } from 'next/navigation'
import { TopBar } from '@/components/organisms/top-bar'
import { BottomNav } from '@/components/organisms/bottom-nav'

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  return (
    <div className="relative flex min-h-[100dvh] flex-col overflow-x-hidden">
      {/* Layered atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-30"
        style={{
          background: `
            radial-gradient(ellipse 60% 40% at 50% 0%, #FFE0E7 0%, transparent 70%),
            radial-gradient(ellipse 80% 50% at 100% 100%, #FFEDD5 0%, transparent 60%),
            linear-gradient(180deg, #FFF5F7 0%, #FFEEF2 100%)
          `,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-0 -z-20 h-96 w-96 rounded-full opacity-30 animate-drift"
        style={{ background: 'radial-gradient(circle, #FF758F, transparent 70%)' }}
      />

      <TopBar user={user} />

      <main className="flex-1 pb-28">
        <div className="mx-auto w-full max-w-[480px] px-5">{children}</div>
      </main>

      <BottomNav />
    </div>
  )
}
