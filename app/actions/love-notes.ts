'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'
import { NOTE_MOODS } from '@/lib/constants/note-moods'

const VALID_MOODS = NOTE_MOODS.map((m) => m.key)

export async function createLoveNote(formData: FormData) {
  const content = String(formData.get('content') ?? '').trim()
  const moodRaw = String(formData.get('mood') ?? '').trim()
  const mood = VALID_MOODS.includes(moodRaw as never) ? moodRaw : null
  const shared = formData.get('shared') !== 'off'

  if (!content) {
    redirect('/notes/new?error=Catatan+gak+boleh+kosong')
  }
  if (content.length > 2000) {
    redirect('/notes/new?error=Catatan+terlalu+panjang+(max+2000+karakter)')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { error } = await supabase.from('love_notes').insert({
    user_id: user.id,
    content,
    mood,
    shared,
  })

  if (error) {
    redirect(`/notes/new?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/notes', 'layout')
  revalidatePath('/dashboard')
  redirect('/notes?added=1')
}

export async function updateLoveNote(id: string, formData: FormData) {
  const content = String(formData.get('content') ?? '').trim()
  const moodRaw = String(formData.get('mood') ?? '').trim()
  const mood = VALID_MOODS.includes(moodRaw as never) ? moodRaw : null
  const shared = formData.get('shared') !== 'off'

  if (!content) {
    redirect(`/notes/${id}/edit?error=Catatan+gak+boleh+kosong`)
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from('love_notes')
    .update({ content, mood, shared })
    .eq('id', id)

  if (error) {
    redirect(`/notes/${id}/edit?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/notes', 'layout')
  redirect(`/notes/${id}?updated=1`)
}

export async function deleteLoveNote(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('love_notes')
    .delete()
    .eq('id', id)
    .select('id')

  if (error) {
    console.error('[deleteLoveNote]', error)
    redirect(`/notes/${id}?error=${encodeURIComponent(error.message)}`)
  }
  if (!data || data.length === 0) {
    redirect(`/notes/${id}?error=Tidak+bisa+menghapus+catatan+ini`)
  }

  revalidatePath('/notes', 'layout')
  redirect('/notes?deleted=1')
}
