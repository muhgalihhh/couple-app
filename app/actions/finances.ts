'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

const TYPES = ['expense', 'income'] as const

function parseAmount(raw: string): number | null {
  const cleaned = raw.replace(/[^\d]/g, '') // strip non-digit
  if (!cleaned) return null
  const n = Number(cleaned)
  if (isNaN(n) || n <= 0) return null
  return n
}

export async function createTransaction(formData: FormData) {
  const type = String(formData.get('type') ?? 'expense') as
    | 'expense'
    | 'income'
  const amountRaw = String(formData.get('amount') ?? '')
  const category = String(formData.get('category') ?? '').trim()
  const description =
    String(formData.get('description') ?? '').trim() || null
  const date =
    String(formData.get('date') ?? '').trim() ||
    new Date().toISOString().slice(0, 10)
  const shared = formData.get('shared') !== 'off' // default ON kecuali explicit

  if (!TYPES.includes(type)) {
    redirect('/finances/new?error=Tipe+transaksi+tidak+valid')
  }

  const amount = parseAmount(amountRaw)
  if (amount == null) {
    redirect('/finances/new?error=Jumlah+harus+lebih+dari+0')
  }
  if (!category) {
    redirect('/finances/new?error=Pilih+kategori+dulu')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { error } = await supabase.from('transactions').insert({
    user_id: user.id,
    type,
    amount,
    category,
    description,
    date,
    shared,
  })

  if (error) {
    redirect(`/finances/new?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/finances', 'layout')
  redirect('/finances?added=1')
}

export async function updateTransaction(id: string, formData: FormData) {
  const type = String(formData.get('type') ?? 'expense') as
    | 'expense'
    | 'income'
  const amount = parseAmount(String(formData.get('amount') ?? ''))
  const category = String(formData.get('category') ?? '').trim()
  const description =
    String(formData.get('description') ?? '').trim() || null
  const date = String(formData.get('date') ?? '').trim()
  const shared = formData.get('shared') !== 'off'

  if (amount == null) {
    redirect(`/finances/${id}/edit?error=Jumlah+harus+lebih+dari+0`)
  }
  if (!category) {
    redirect(`/finances/${id}/edit?error=Pilih+kategori+dulu`)
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('transactions')
    .update({ type, amount, category, description, date, shared })
    .eq('id', id)

  if (error) {
    redirect(
      `/finances/${id}/edit?error=${encodeURIComponent(error.message)}`
    )
  }

  revalidatePath('/finances', 'layout')
  redirect('/finances?updated=1')
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('transactions')
    .delete()
    .eq('id', id)
    .select('id')

  if (error) {
    console.error('[deleteTransaction]', error)
    redirect(
      `/finances/${id}/edit?error=${encodeURIComponent(error.message)}`
    )
  }
  if (!data || data.length === 0) {
    redirect(
      `/finances/${id}/edit?error=Tidak+bisa+menghapus+transaksi+ini`
    )
  }

  revalidatePath('/finances', 'layout')
  redirect('/finances?deleted=1')
}
