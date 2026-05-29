import { createClient } from '@/utils/supabase/server'
import { getPartner } from '@/lib/db/couples'
import type {
  DatePlanWithSummary,
  DatePlanWithActivities,
} from '@/lib/types/date-plans'

export async function listDatePlans(): Promise<DatePlanWithSummary[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user) return []

  // Sertakan start_time supaya kalender bisa tampilkan "jam paling awal" per plan
  const { data, error } = await supabase
    .from('date_plans')
    .select('*, activities:date_plan_activities(id, cost, completed, start_time)')
    .order('date', { ascending: false })

  if (error) {
    console.error('[listDatePlans]', error)
    return []
  }

  const partner = await getPartner()
  const myFirstName =
    (user.user_metadata?.full_name ?? user.email ?? 'Kamu').split(' ')[0]

  return (data ?? []).map((p: DatePlanWithSummary) => {
    const isMine = p.user_id === user.id
    return {
      ...p,
      is_mine: isMine,
      owner_name: isMine ? myFirstName : partner?.name?.split(' ')[0],
      owner_avatar: isMine
        ? (user.user_metadata?.avatar_url ?? null)
        : (partner?.avatar_url ?? null),
    }
  })
}

export async function getDatePlan(
  id: string
): Promise<DatePlanWithActivities | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('date_plans')
    .select('*, activities:date_plan_activities(*)')
    .eq('id', id)
    .single()

  if (error) {
    console.error('[getDatePlan]', error)
    return null
  }

  const plan = data as unknown as DatePlanWithActivities
  plan.activities = [...(plan.activities ?? [])].sort(
    (a, b) => a.position - b.position
  )
  return plan
}

export function calcSpent(activities: { cost: number }[]) {
  return activities.reduce((sum, a) => sum + Number(a.cost ?? 0), 0)
}
