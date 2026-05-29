import { createClient } from '@/utils/supabase/server'
import { getPartner } from '@/lib/db/couples'
import type { Transaction, TransactionWithOwner } from '@/lib/types/finances'

// Re-export untuk konsumer lama yang masih import dari sini
export { summarize, monthRange, type MonthlySummary } from '@/lib/finance'

/**
 * List transaksi dalam range tanggal tertentu (inklusif).
 * Otomatis include transaksi partner (jika shared & terhubung).
 */
export async function listTransactions(
  from: string,
  to: string
): Promise<TransactionWithOwner[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .gte('date', from)
    .lte('date', to)
    .order('date', { ascending: false })
    .order('created_at', { ascending: false })

  if (error) {
    console.error('[listTransactions]', error)
    return []
  }

  const partner = await getPartner()

  return (data ?? []).map((t: Transaction) => ({
    ...t,
    amount: Number(t.amount),
    is_mine: t.user_id === user.id,
    owner_name:
      t.user_id === user.id
        ? (user.user_metadata?.full_name ?? 'Kamu').split(' ')[0]
        : partner?.name?.split(' ')[0],
    owner_avatar:
      t.user_id === user.id
        ? user.user_metadata?.avatar_url
        : partner?.avatar_url ?? null,
  }))
}

export async function getTransaction(
  id: string
): Promise<TransactionWithOwner | null> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .eq('id', id)
    .maybeSingle()

  if (error || !data) return null

  const partner = await getPartner()
  const t = data as Transaction

  return {
    ...t,
    amount: Number(t.amount),
    is_mine: t.user_id === user.id,
    owner_name:
      t.user_id === user.id
        ? (user.user_metadata?.full_name ?? 'Kamu').split(' ')[0]
        : partner?.name?.split(' ')[0],
    owner_avatar:
      t.user_id === user.id
        ? user.user_metadata?.avatar_url
        : partner?.avatar_url ?? null,
  }
}

