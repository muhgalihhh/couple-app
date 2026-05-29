'use client'

import { useMemo, useState } from 'react'
import { MemoryCard } from '@/components/molecules/memory-card'
import {
  OwnerFilterTabs,
  type OwnerScope,
} from '@/components/molecules/owner-filter-tabs'
import type { MemoryWithUrl } from '@/lib/types/memories'

interface GalleryViewProps {
  memories: MemoryWithUrl[]
  partner?: { name: string; avatar?: string | null } | null
  me?: { name: string; avatar?: string | null }
}

export function GalleryView({ memories, partner, me }: GalleryViewProps) {
  const hasPartner = Boolean(partner)
  const [scope, setScope] = useState<OwnerScope>('mine')

  const filtered = useMemo(() => {
    if (!hasPartner) return memories
    return memories.filter((m) =>
      scope === 'mine' ? m.is_mine : !m.is_mine
    )
  }, [memories, scope, hasPartner])

  const myCount = useMemo(
    () => memories.filter((m) => m.is_mine).length,
    [memories]
  )
  const partnerCount = useMemo(
    () => memories.filter((m) => !m.is_mine).length,
    [memories]
  )

  // Group by month for header chips
  const grouped = useMemo(() => {
    const map: Record<string, MemoryWithUrl[]> = {}
    for (const m of filtered) {
      const key = m.taken_at.slice(0, 7) // YYYY-MM
      if (!map[key]) map[key] = []
      map[key].push(m)
    }
    return Object.entries(map).sort(([a], [b]) => b.localeCompare(a))
  }, [filtered])

  return (
    <div className="space-y-5 animate-fade-in">
      {hasPartner && (
        <OwnerFilterTabs
          value={scope}
          onChange={setScope}
          myCount={myCount}
          partnerCount={partnerCount}
          myAvatar={me?.avatar}
          myName={me?.name ?? 'Aku'}
          partnerAvatar={partner?.avatar}
          partnerName={partner?.name ?? 'Pasangan'}
        />
      )}

      {filtered.length === 0 ? (
        <EmptyScope hasPartner={hasPartner} scope={scope} />
      ) : (
        <div className="space-y-6">
          {grouped.map(([monthKey, items]) => (
            <section key={monthKey} className="space-y-3">
              <h2 className="px-1 text-xs font-bold uppercase tracking-wider text-ink-soft">
                {formatMonth(monthKey)}{' '}
                <span className="ml-1 font-medium text-ink-muted">
                  · {items.length} momen
                </span>
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {items.map((m, idx) => (
                  <MemoryCard key={m.id} memory={m} index={idx} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  )
}

function EmptyScope({
  hasPartner,
  scope,
}: {
  hasPartner: boolean
  scope: OwnerScope
}) {
  return (
    <div className="rounded-3xl bg-surface p-8 text-center shadow-sm">
      <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-soft via-on-brand to-accent-soft text-2xl">
        📷
      </div>
      <p className="font-display text-base font-semibold text-ink">
        {!hasPartner
          ? 'Belum ada momen'
          : scope === 'mine'
            ? 'Kamu belum simpan momen'
            : 'Pasangan belum simpan momen'}
      </p>
      <p className="mt-1 text-xs text-ink-soft">
        {!hasPartner || scope === 'mine'
          ? 'Tap Tambah di atas untuk upload foto pertama.'
          : 'Tunggu pasangan, atau cek tab Aku.'}
      </p>
    </div>
  )
}

const monthNames = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
]

function formatMonth(key: string): string {
  // key = "YYYY-MM"
  const [y, m] = key.split('-')
  const monthIdx = Number(m) - 1
  return `${monthNames[monthIdx]} ${y}`
}
