export type TransactionType = 'expense' | 'income'

export interface Transaction {
  id: string
  user_id: string
  type: TransactionType
  amount: number
  category: string
  description: string | null
  date: string
  shared: boolean
  created_at: string
  updated_at: string
}

export interface TransactionWithOwner extends Transaction {
  /** Apakah transaksi ini milik user yang sedang login */
  is_mine: boolean
  /** Nama yang nge-input (untuk display "Galih" / "Dinda") */
  owner_name?: string
  owner_avatar?: string | null
}
