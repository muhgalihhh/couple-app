import { createClient } from '@/utils/supabase/server'
import { getPartner } from '@/lib/db/couples'
import type { Memory, MemoryWithUrl } from '@/lib/types/memories'

export async function listMemories(): Promise<MemoryWithUrl[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .order('taken_at', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[listMemories]', error)
    return []
  }

  const partner = await getPartner()
  const myFirstName =
    (user.user_metadata?.full_name ?? user.email ?? 'Kamu').split(' ')[0]

  return (data ?? []).map((m: Memory) => {
    const {
      data: { publicUrl },
    } = supabase.storage.from('memories').getPublicUrl(m.image_path)

    const isMine = m.user_id === user.id
    return {
      ...m,
      image_url: publicUrl,
      is_mine: isMine,
      owner_name: isMine ? myFirstName : partner?.name?.split(' ')[0],
      owner_avatar: isMine
        ? (user.user_metadata?.avatar_url ?? null)
        : (partner?.avatar_url ?? null),
    }
  })
}

export async function getMemory(
  id: string
): Promise<MemoryWithUrl | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('memories')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error || !data) return null

  const partner = await getPartner()
  const m = data as Memory
  const {
    data: { publicUrl },
  } = supabase.storage.from('memories').getPublicUrl(m.image_path)

  const isMine = m.user_id === user.id
  return {
    ...m,
    image_url: publicUrl,
    is_mine: isMine,
    owner_name: isMine
      ? (user.user_metadata?.full_name ?? 'Kamu').split(' ')[0]
      : partner?.name?.split(' ')[0],
    owner_avatar: isMine
      ? (user.user_metadata?.avatar_url ?? null)
      : (partner?.avatar_url ?? null),
  }
}

export async function getLatestMemory(): Promise<MemoryWithUrl | null> {
  const list = await listMemories()
  return list[0] ?? null
}
