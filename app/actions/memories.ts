'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

const MAX_SIZE = 5 * 1024 * 1024 // 5 MB
const ALLOWED = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif',
]

export async function createMemory(formData: FormData) {
  const file = formData.get('image')
  const caption = String(formData.get('caption') ?? '').trim() || null
  const takenAt =
    String(formData.get('taken_at') ?? '').trim() ||
    new Date().toISOString().slice(0, 10)
  const location = String(formData.get('location') ?? '').trim() || null
  const shared = formData.get('shared') !== 'off'

  if (!(file instanceof File) || file.size === 0) {
    redirect('/gallery/new?error=Pilih+foto+dulu')
  }
  if (file.size > MAX_SIZE) {
    redirect('/gallery/new?error=Ukuran+file+maksimal+5+MB')
  }
  if (!ALLOWED.includes(file.type)) {
    redirect(
      '/gallery/new?error=Format+harus+JPG%2C+PNG%2C+WEBP%2C+GIF%2C+atau+HEIC'
    )
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Upload ke storage
  const ext = file.type.split('/')[1] ?? 'jpg'
  const filename = `${crypto.randomUUID()}.${ext}`
  const path = `${user.id}/${filename}`

  const { error: uploadError } = await supabase.storage
    .from('memories')
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    redirect(`/gallery/new?error=${encodeURIComponent(uploadError.message)}`)
  }

  // Insert metadata
  const { error: insertError } = await supabase.from('memories').insert({
    user_id: user.id,
    image_path: path,
    caption,
    taken_at: takenAt,
    location,
    shared,
  })

  if (insertError) {
    // Roll back: hapus file yang sudah ke-upload
    await supabase.storage.from('memories').remove([path])
    redirect(
      `/gallery/new?error=${encodeURIComponent(insertError.message)}`
    )
  }

  revalidatePath('/gallery', 'layout')
  revalidatePath('/dashboard')
  redirect('/gallery?added=1')
}

export async function updateMemory(id: string, formData: FormData) {
  const caption = String(formData.get('caption') ?? '').trim() || null
  const takenAt = String(formData.get('taken_at') ?? '').trim()
  const location = String(formData.get('location') ?? '').trim() || null
  const shared = formData.get('shared') !== 'off'

  if (!takenAt) {
    redirect(`/gallery/${id}/edit?error=Tanggal+wajib+diisi`)
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('memories')
    .update({ caption, taken_at: takenAt, location, shared })
    .eq('id', id)

  if (error) {
    redirect(`/gallery/${id}/edit?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/gallery', 'layout')
  redirect(`/gallery/${id}?updated=1`)
}

export async function deleteMemory(id: string) {
  const supabase = await createClient()

  // Ambil dulu path-nya supaya bisa hapus file di storage juga
  const { data: row } = await supabase
    .from('memories')
    .select('image_path')
    .eq('id', id)
    .maybeSingle()

  const { data: deleted, error } = await supabase
    .from('memories')
    .delete()
    .eq('id', id)
    .select('id')

  if (error) {
    console.error('[deleteMemory]', error)
    redirect(`/gallery/${id}?error=${encodeURIComponent(error.message)}`)
  }
  if (!deleted || deleted.length === 0) {
    redirect(`/gallery/${id}?error=Tidak+bisa+menghapus+momen+ini`)
  }

  // Cleanup file di storage (best-effort, abaikan error)
  if (row?.image_path) {
    await supabase.storage.from('memories').remove([row.image_path])
  }

  revalidatePath('/gallery', 'layout')
  revalidatePath('/dashboard')
  redirect('/gallery?deleted=1')
}
