export interface Memory {
  id: string
  user_id: string
  image_path: string
  caption: string | null
  taken_at: string
  location: string | null
  shared: boolean
  created_at: string
}

export interface MemoryWithUrl extends Memory {
  image_url: string
  is_mine: boolean
  owner_name?: string
  owner_avatar?: string | null
}
