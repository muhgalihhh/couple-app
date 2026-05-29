import { Heart, Sparkles } from 'lucide-react'

export function FloatingHearts() {
  const hearts = [
    { left: '8%', top: '14%', size: 'h-5 w-5', delay: '0s', rot: '-12deg', color: 'text-brand/40' },
    { left: '85%', top: '18%', size: 'h-4 w-4', delay: '-2s', rot: '15deg', color: 'text-brand-light/50' },
    { left: '12%', top: '72%', size: 'h-6 w-6', delay: '-4s', rot: '8deg', color: 'text-accent/40' },
    { left: '88%', top: '78%', size: 'h-3 w-3', delay: '-1s', rot: '-20deg', color: 'text-lavender/60' },
    { left: '50%', top: '8%', size: 'h-3 w-3', delay: '-3s', rot: '5deg', color: 'text-brand/30' },
    { left: '92%', top: '50%', size: 'h-4 w-4', delay: '-5s', rot: '-8deg', color: 'text-brand/35' },
  ]

  const sparkles = [
    { left: '18%', top: '32%', delay: '0s' },
    { left: '78%', top: '60%', delay: '-2s' },
    { left: '35%', top: '88%', delay: '-4s' },
  ]

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {hearts.map((h, i) => (
        <Heart
          key={`h-${i}`}
          fill="currentColor"
          className={`absolute animate-float ${h.size} ${h.color}`}
          style={
            {
              left: h.left,
              top: h.top,
              animationDelay: h.delay,
              ['--rot' as never]: h.rot,
              transform: `rotate(${h.rot})`,
            } as React.CSSProperties
          }
        />
      ))}
      {sparkles.map((s, i) => (
        <Sparkles
          key={`s-${i}`}
          className="absolute h-4 w-4 animate-pulse-soft text-accent/50"
          style={{ left: s.left, top: s.top, animationDelay: s.delay }}
        />
      ))}
    </div>
  )
}

export function GlowOrb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full blur-3xl ${className}`}
    />
  )
}
