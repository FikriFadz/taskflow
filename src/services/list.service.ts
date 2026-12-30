import { db } from '@/lib/db'
import type { TaskList } from '@/types/task'

export async function getLists(userId: string) {
  const rows = await db.task_lists.where('user_id').equals(userId).toArray()
  return rows.filter((l) => !l.deleted_at).sort((a, b) => a.name.localeCompare(b.name))
}

export async function createList(userId: string, name: string): Promise<TaskList> {
  if (!name.trim()) throw new Error('List name is required')
  const now = new Date().toISOString()
  const list: TaskList = {
    id: crypto.randomUUID(),
    user_id: userId,
    name: name.trim(),
    color: null,
    position: 0,
    created_at: now,
    updated_at: now,
    deleted_at: null,
    version: 0,
    dirty: 1,
  }
  await db.task_lists.add(list)
  return list
}

// Soft delete; its tasks move back to the Inbox
export async function deleteList(id: string) {
  await db.transaction('rw', db.task_lists, db.tasks, async () => {
    const now = new Date().toISOString()
    await db.tasks.where('list_id').equals(id).modify({ list_id: null, updated_at: now, dirty: 1 })
    await db.task_lists.update(id, { deleted_at: now, updated_at: now, dirty: 1 })
  })
}
