import { createClient } from '@/utils/supabase/server'

export interface Partner {
  id: string
  name: string
  avatar_url: string | null
  email: string
  connected_at: string
}

/**
 * Ambil partner user yang sedang login (kalau ada).
 * Pakai RPC SECURITY DEFINER yang aman: cuma return partner asli, gak bisa bocor.
 */
export async function getPartner(): Promise<Partner | null> {
  const supabase = await createClient()
  const { data, error } = await supabase.rpc('get_my_partner')

  if (error) {
    console.error('[getPartner]', error)
    return null
  }
  if (!data || data.length === 0) return null

  const row = data[0]
  return {
    id: row.id,
    name: row.name,
    avatar_url: row.avatar_url,
    email: row.email,
    connected_at: row.connected_at,
  }
}

/**
 * Ambil kode invite milik user saat ini (RLS membatasi ke user.id sendiri).
 */
export async function getMyInviteCode(): Promise<string | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('user_codes')
    .select('code')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error) {
    console.error('[getMyInviteCode]', error)
    return null
  }
  return data?.code ?? null
}

/**
 * Format kode 6 char jadi `XXX-XXX` untuk display.
 */
export function formatInviteCode(code: string): string {
  if (!code || code.length < 6) return code
  return `${code.slice(0, 3)}-${code.slice(3, 6)}`
}
