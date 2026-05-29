import { createClient } from '@/utils/supabase/server'
import { getPartner } from '@/lib/db/couples'
import type { LoveNote, LoveNoteWithOwner } from '@/lib/types/love-notes'

export async function listLoveNotes(): Promise<LoveNoteWithOwner[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('love_notes')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[listLoveNotes]', error)
    return []
  }

  const partner = await getPartner()
  const myFirstName =
    (user.user_metadata?.full_name ?? user.email ?? 'Kamu').split(' ')[0]

  return (data ?? []).map((n: LoveNote) => {
    const isMine = n.user_id === user.id
    return {
      ...n,
      is_mine: isMine,
      owner_name: isMine ? myFirstName : partner?.name?.split(' ')[0],
      owner_avatar: isMine
        ? (user.user_metadata?.avatar_url ?? null)
        : (partner?.avatar_url ?? null),
    }
  })
}

export async function getLoveNote(
  id: string
): Promise<LoveNoteWithOwner | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('love_notes')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error || !data) return null

  const partner = await getPartner()
  const n = data as LoveNote
  const isMine = n.user_id === user.id

  return {
    ...n,
    is_mine: isMine,
    owner_name: isMine
      ? (user.user_metadata?.full_name ?? 'Kamu').split(' ')[0]
      : partner?.name?.split(' ')[0],
    owner_avatar: isMine
      ? (user.user_metadata?.avatar_url ?? null)
      : (partner?.avatar_url ?? null),
  }
}
