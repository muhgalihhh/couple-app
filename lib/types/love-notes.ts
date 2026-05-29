export type NoteMood =
  | 'love'
  | 'happy'
  | 'miss'
  | 'thanks'
  | 'sorry'
  | 'silly'
  | 'just'

export interface LoveNote {
  id: string
  user_id: string
  content: string
  mood: NoteMood | null
  shared: boolean
  created_at: string
  updated_at: string
}

export interface LoveNoteWithOwner extends LoveNote {
  is_mine: boolean
  owner_name?: string
  owner_avatar?: string | null
}
