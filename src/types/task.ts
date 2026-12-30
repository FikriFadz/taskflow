export type Priority = 0 | 1 | 2 | 3 | 4 // none, low, medium, high, urgent

export type Task = {
  id: string
  user_id: string
  list_id: string | null
  parent_id: string | null
  title: string
  description: string
  status: 'pending' | 'completed'
  priority: Priority
  due_at: string | null // ISO, UTC
  start_at: string | null
  is_starred: boolean
  recurrence_rule: string | null
  position: number
  created_at: string
  updated_at: string
  completed_at: string | null
  deleted_at: string | null
  version: number
  dirty?: number // local only, see sync
}

export type TaskList = {
  id: string
  user_id: string
  name: string
  color: string | null
  position: number
  created_at: string
  updated_at: string
  deleted_at: string | null
  version: number
  dirty?: number // local only, see sync
}
