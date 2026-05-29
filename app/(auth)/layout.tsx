import { type ReactNode } from 'react'
import { FloatingHearts } from '@/components/atoms/decorations'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-[100dvh] overflow-hidden">
      {/* === Layered background === */}
      {/* Base gradient mesh */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-30"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 20% 10%, #FFE0E7 0%, transparent 60%),
            radial-gradient(ellipse 70% 50% at 90% 30%, #FFD4DD 0%, transparent 55%),
            radial-gradient(ellipse 90% 70% at 50% 100%, #FFEAD5 0%, transparent 55%),
            linear-gradient(180deg, #FFF5F7 0%, #FFEEF2 100%)
          `,
        }}
      />

      {/* Animated blobs */}
      <div
        aria-hidden="true"
        className="animate-blob animate-drift absolute -top-32 -right-20 -z-20 h-80 w-80 opacity-40"
        style={{ background: 'radial-gradient(circle, #FF758F, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="animate-blob animate-drift absolute -bottom-40 -left-24 -z-20 h-96 w-96 opacity-30"
        style={{
          background: 'radial-gradient(circle, #C4B5FD, transparent 70%)',
          animationDelay: '-4s',
        }}
      />

      {/* Subtle grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Floating decorative hearts */}
      <FloatingHearts />

      {/* Centered content */}
      <div className="relative flex min-h-[100dvh] items-center justify-center px-5 py-8">
        {children}
      </div>
    </div>
  )
}
