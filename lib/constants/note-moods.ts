import type { NoteMood } from '@/lib/types/love-notes'

export interface MoodDef {
  key: NoteMood
  emoji: string
  label: string
  /** Tailwind class untuk bg card */
  cardBg: string
  /** Tailwind class untuk accent (emoji halo, footer divider) */
  accent: string
}

export const NOTE_MOODS: MoodDef[] = [
  {
    key: 'love',
    emoji: '💖',
    label: 'Cinta',
    cardBg: 'from-rose-100 via-pink-50 to-rose-50',
    accent: 'bg-rose-200/60',
  },
  {
    key: 'happy',
    emoji: '😊',
    label: 'Senang',
    cardBg: 'from-amber-100 via-yellow-50 to-amber-50',
    accent: 'bg-amber-200/60',
  },
  {
    key: 'miss',
    emoji: '🥺',
    label: 'Kangen',
    cardBg: 'from-sky-100 via-blue-50 to-sky-50',
    accent: 'bg-sky-200/60',
  },
  {
    key: 'thanks',
    emoji: '🙏',
    label: 'Terimakasih',
    cardBg: 'from-emerald-100 via-green-50 to-emerald-50',
    accent: 'bg-emerald-200/60',
  },
  {
    key: 'sorry',
    emoji: '🥲',
    label: 'Maaf',
    cardBg: 'from-orange-100 via-amber-50 to-orange-50',
    accent: 'bg-orange-200/60',
  },
  {
    key: 'silly',
    emoji: '😜',
    label: 'Iseng',
    cardBg: 'from-violet-100 via-purple-50 to-violet-50',
    accent: 'bg-violet-200/60',
  },
  {
    key: 'just',
    emoji: '💭',
    label: 'Biasa aja',
    cardBg: 'from-stone-100 via-neutral-50 to-stone-50',
    accent: 'bg-stone-200/60',
  },
]

const byKey: Record<string, MoodDef> = {}
NOTE_MOODS.forEach((m) => (byKey[m.key] = m))

export function getMood(key: NoteMood | null | undefined): MoodDef {
  if (!key) return NOTE_MOODS[NOTE_MOODS.length - 1] // 'just'
  return byKey[key] ?? NOTE_MOODS[NOTE_MOODS.length - 1]
}
