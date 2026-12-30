import Dexie, { type EntityTable } from 'dexie'
import type { Task, TaskList } from '@/types/task'

export const db = new Dexie('taskflow') as Dexie & {
  tasks: EntityTable<Task, 'id'>
  task_lists: EntityTable<TaskList, 'id'>
}

// Only indexed fields are listed here
db.version(1).stores({ tasks: 'id, user_id, parent_id, list_id' })
db.version(2).stores({ task_lists: 'id, user_id' })
// Everything created before sync existed still needs uploading
db.version(3)
  .stores({})
  .upgrade(async (tx) => {
    for (const name of ['tasks', 'task_lists']) {
      await tx.table(name).toCollection().modify({ version: 0, dirty: 1 })
    }
  })
