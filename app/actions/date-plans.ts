'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/utils/supabase/server'

// ── PLANS ──────────────────────────────────────────────────────────────

export async function createDatePlan(formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const date = String(formData.get('date') ?? '').trim()
  const location = String(formData.get('location') ?? '').trim() || null
  const notes = String(formData.get('notes') ?? '').trim() || null
  const budgetStr = String(formData.get('budget') ?? '').trim()
  const budget = budgetStr ? Number(budgetStr) : null

  if (!title) redirect('/date-plans/new?error=Judul+wajib+diisi')
  if (!date) redirect('/date-plans/new?error=Tanggal+wajib+diisi')
  if (budget !== null && (isNaN(budget) || budget < 0)) {
    redirect('/date-plans/new?error=Budget+tidak+valid')
  }

  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data, error } = await supabase
    .from('date_plans')
    .insert({
      user_id: user.id,
      title,
      date,
      location,
      notes,
      budget,
    })
    .select('id')
    .single()

  if (error || !data) {
    redirect(
      `/date-plans/new?error=${encodeURIComponent(error?.message ?? 'Gagal membuat rencana')}`
    )
  }

  revalidatePath('/date-plans')
  redirect(`/date-plans/${data.id}`)
}

export async function updateDatePlan(id: string, formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const date = String(formData.get('date') ?? '').trim()
  const location = String(formData.get('location') ?? '').trim() || null
  const notes = String(formData.get('notes') ?? '').trim() || null
  const budgetStr = String(formData.get('budget') ?? '').trim()
  const budget = budgetStr ? Number(budgetStr) : null
  const status = String(formData.get('status') ?? 'planned') as
    | 'planned'
    | 'in_progress'
    | 'done'
    | 'cancelled'

  if (!title) redirect(`/date-plans/${id}/edit?error=Judul+wajib+diisi`)
  if (!date) redirect(`/date-plans/${id}/edit?error=Tanggal+wajib+diisi`)

  const supabase = await createClient()
  const { error } = await supabase
    .from('date_plans')
    .update({ title, date, location, notes, budget, status })
    .eq('id', id)

  if (error) {
    redirect(`/date-plans/${id}/edit?error=${encodeURIComponent(error.message)}`)
  }

  revalidatePath('/date-plans')
  revalidatePath(`/date-plans/${id}`)
  redirect(`/date-plans/${id}`)
}

export async function deleteDatePlan(id: string) {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('date_plans')
    .delete()
    .eq('id', id)
    .select('id')

  if (error) {
    console.error('[deleteDatePlan]', error)
    redirect(
      `/date-plans/${id}/edit?error=${encodeURIComponent(error.message)}`
    )
  }

  if (!data || data.length === 0) {
    redirect(
      `/date-plans/${id}/edit?error=Rencana+tidak+ditemukan+atau+tidak+punya+izin+menghapus`
    )
  }

  revalidatePath('/date-plans', 'layout')
  redirect('/date-plans?deleted=1')
}

// ── ACTIVITIES ─────────────────────────────────────────────────────────

export async function addActivity(planId: string, formData: FormData) {
  const title = String(formData.get('title') ?? '').trim()
  const costStr = String(formData.get('cost') ?? '').trim()
  const startTime = String(formData.get('start_time') ?? '').trim() || null
  const locationName =
    String(formData.get('location_name') ?? '').trim() || null
  const latStr = String(formData.get('latitude') ?? '').trim()
  const lngStr = String(formData.get('longitude') ?? '').trim()
  const latitude = latStr ? Number(latStr) : null
  const longitude = lngStr ? Number(lngStr) : null
  const cost = costStr ? Number(costStr) : 0

  if (!title) return
  if (isNaN(cost) || cost < 0) return
  // lat/lng harus paired (sesuai DB constraint)
  if ((latitude == null) !== (longitude == null)) return

  const supabase = await createClient()

  // posisi = max + 1
  const { data: last } = await supabase
    .from('date_plan_activities')
    .select('position')
    .eq('date_plan_id', planId)
    .order('position', { ascending: false })
    .limit(1)
    .maybeSingle()

  const nextPosition = (last?.position ?? -1) + 1

  await supabase.from('date_plan_activities').insert({
    date_plan_id: planId,
    title,
    cost,
    start_time: startTime,
    location_name: locationName,
    latitude,
    longitude,
    position: nextPosition,
  })

  revalidatePath(`/date-plans/${planId}`)
}

export async function updateActivity(
  id: string,
  planId: string,
  formData: FormData
) {
  const title = String(formData.get('title') ?? '').trim()
  const description = String(formData.get('description') ?? '').trim() || null
  const startTime = String(formData.get('start_time') ?? '').trim() || null
  const durationStr = String(formData.get('duration_minutes') ?? '').trim()
  const duration = durationStr ? Number(durationStr) : null
  const costStr = String(formData.get('cost') ?? '').trim()
  const cost = costStr ? Number(costStr) : 0
  const locationName =
    String(formData.get('location_name') ?? '').trim() || null
  const latStr = String(formData.get('latitude') ?? '').trim()
  const lngStr = String(formData.get('longitude') ?? '').trim()
  const latitude = latStr ? Number(latStr) : null
  const longitude = lngStr ? Number(lngStr) : null

  if (!title) return
  if ((latitude == null) !== (longitude == null)) return

  const supabase = await createClient()
  await supabase
    .from('date_plan_activities')
    .update({
      title,
      description,
      start_time: startTime,
      duration_minutes: duration,
      cost,
      location_name: locationName,
      latitude,
      longitude,
    })
    .eq('id', id)

  revalidatePath(`/date-plans/${planId}`)
}

export async function deleteActivity(id: string, planId: string) {
  const supabase = await createClient()
  await supabase.from('date_plan_activities').delete().eq('id', id)
  revalidatePath(`/date-plans/${planId}`)
}

export async function toggleActivity(
  id: string,
  planId: string,
  completed: boolean
) {
  const supabase = await createClient()
  await supabase
    .from('date_plan_activities')
    .update({ completed })
    .eq('id', id)
  revalidatePath(`/date-plans/${planId}`)
}

export async function reorderActivities(
  planId: string,
  orderedIds: string[]
) {
  const supabase = await createClient()
  // Parallel updates — RLS sudah scope via parent plan
  await Promise.all(
    orderedIds.map((id, position) =>
      supabase
        .from('date_plan_activities')
        .update({ position })
        .eq('id', id)
    )
  )
  revalidatePath(`/date-plans/${planId}`)
}
