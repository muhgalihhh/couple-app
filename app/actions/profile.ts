'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

const MAX_AVATAR_SIZE = 2 * 1024 * 1024 // 2 MB
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export async function updateProfile(formData: FormData) {
  const fullName = String(formData.get('full_name') ?? '').trim()

  if (!fullName) {
    redirect('/profile?error=Nama+tidak+boleh+kosong')
  }
  if (fullName.length < 2) {
    redirect('/profile?error=Nama+terlalu+pendek')
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.updateUser({
    data: { full_name: fullName },
  })

  if (error) {
    redirect(`/profile?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/profile')
  revalidatePath('/dashboard')
  redirect('/profile?updated=profile')
}

export async function uploadAvatar(formData: FormData) {
  const file = formData.get('avatar')

  if (!(file instanceof File) || file.size === 0) {
    redirect('/profile?error=File+tidak+ditemukan')
  }

  if (file.size > MAX_AVATAR_SIZE) {
    redirect('/profile?error=Ukuran+file+maksimal+2+MB')
  }

  if (!ALLOWED_MIME.includes(file.type)) {
    redirect('/profile?error=Format+harus+JPG%2C+PNG%2C+WEBP%2C+atau+GIF')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  // Bersihkan file lama di folder user sebelum upload baru
  const { data: existing } = await supabase.storage
    .from('avatars')
    .list(user.id)

  if (existing && existing.length > 0) {
    const paths = existing.map((f) => `${user.id}/${f.name}`)
    await supabase.storage.from('avatars').remove(paths)
  }

  const ext = file.type.split('/')[1] ?? 'jpg'
  const path = `${user.id}/avatar-${Date.now()}.${ext}`

  const { error: uploadError } = await supabase.storage
    .from('avatars')
    .upload(path, file, {
      cacheControl: '3600',
      upsert: false,
      contentType: file.type,
    })

  if (uploadError) {
    redirect(`/profile?error=${encodeURIComponent(uploadError.message)}`)
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from('avatars').getPublicUrl(path)

  const { error: updateError } = await supabase.auth.updateUser({
    data: { avatar_url: publicUrl },
  })

  if (updateError) {
    redirect(`/profile?error=${encodeURIComponent(updateError.message)}`)
  }

  revalidatePath('/profile')
  revalidatePath('/dashboard')
  redirect('/profile?updated=avatar')
}
