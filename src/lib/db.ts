import Dexie, { type EntityTable } from 'dexie'
import type { Task } from '@/types/task'

export const db = new Dexie('taskflow') as Dexie & {
  tasks: EntityTable<Task, 'id'>
}

// Hanya field yang di-index disenaraikan di sini
db.version(1).stores({ tasks: 'id, user_id, parent_id, list_id' })
