'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

/**
 * Hubungkan akun pengguna ini dengan partner via kode invite.
 * Flow:
 *   1. Bersihkan input (strip dash, uppercase).
 *   2. Lookup user_id partner via RPC.
 *   3. Cek belum punya pasangan.
 *   4. Insert ke `couples` (kanonik: user_a < user_b).
 *   5. Revalidate cache + redirect ke dashboard.
 */
export async function connectByCode(formData: FormData) {
  const raw = String(formData.get('code') ?? '')
  const code = raw.replace(/[-\s]/g, '').toUpperCase()

  if (!code || code.length !== 6) {
    redirect('/couple/connect?error=Kode+harus+6+karakter')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Sudah punya pasangan?
  const { data: existing } = await supabase
    .from('couples')
    .select('id')
    .or(`user_a.eq.${user.id},user_b.eq.${user.id}`)
    .maybeSingle()

  if (existing) {
    redirect('/couple/connect?error=Kamu+sudah+punya+pasangan+terhubung')
  }

  // Lookup partner via RPC
  const { data: partnerId, error: lookupError } = await supabase.rpc(
    'lookup_user_by_code',
    { invite_code: code }
  )

  if (lookupError) {
    redirect(
      `/couple/connect?error=${encodeURIComponent(lookupError.message)}`
    )
  }

  if (!partnerId) {
    redirect(
      '/couple/connect?error=Kode+tidak+ditemukan+atau+kamu+memasukkan+kodemu+sendiri'
    )
  }

  // Cek partner belum punya pasangan
  const { data: partnerCouple } = await supabase
    .from('couples')
    .select('id')
    .or(`user_a.eq.${partnerId},user_b.eq.${partnerId}`)
    .maybeSingle()

  if (partnerCouple) {
    redirect(
      '/couple/connect?error=Pasangan+ini+sudah+terhubung+dengan+orang+lain'
    )
  }

  // Kanonik: user_a < user_b
  const [userA, userB] =
    user.id < partnerId ? [user.id, partnerId] : [partnerId, user.id]

  const { error: insertError } = await supabase
    .from('couples')
    .insert({ user_a: userA, user_b: userB })

  if (insertError) {
    redirect(
      `/couple/connect?error=${encodeURIComponent(insertError.message)}`
    )
  }

  revalidatePath('/', 'layout')
  redirect('/dashboard?connected=1')
}

/**
 * Putuskan koneksi dengan pasangan. RLS membatasi ke owner of the row.
 */
export async function disconnectPartner() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  await supabase
    .from('couples')
    .delete()
    .or(`user_a.eq.${user.id},user_b.eq.${user.id}`)

  revalidatePath('/', 'layout')
  redirect('/profile?updated=disconnect')
}
