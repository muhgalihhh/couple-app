export type DatePlanStatus = 'planned' | 'in_progress' | 'done' | 'cancelled'

export interface DatePlan {
  id: string
  user_id: string
  title: string
  date: string
  location: string | null
  notes: string | null
  budget: number | null
  status: DatePlanStatus
  created_at: string
  updated_at: string
}

export interface DatePlanActivity {
  id: string
  date_plan_id: string
  title: string
  description: string | null
  start_time: string | null
  duration_minutes: number | null
  cost: number
  position: number
  completed: boolean
  location_name: string | null
  latitude: number | null
  longitude: number | null
  created_at: string
}

/** Aktivitas yang punya koordinat — dipakai untuk map overview */
export type ActivityWithCoords = DatePlanActivity & {
  latitude: number
  longitude: number
}

export function hasCoords(
  a: DatePlanActivity
): a is ActivityWithCoords {
  return typeof a.latitude === 'number' && typeof a.longitude === 'number'
}

export type ActivitySummary = Pick<
  DatePlanActivity,
  'id' | 'cost' | 'completed'
>

export interface DatePlanWithSummary extends DatePlan {
  activities: ActivitySummary[]
  /** Apakah plan ini di-create user yang sedang login */
  is_mine?: boolean
  /** Nama yang nge-create (untuk display saat plan dari partner) */
  owner_name?: string
  /** Avatar URL creator (kalau ada) */
  owner_avatar?: string | null
}

export interface DatePlanWithActivities extends DatePlan {
  activities: DatePlanActivity[]
}
