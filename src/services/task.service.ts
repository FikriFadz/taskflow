import { db } from '@/lib/db'
import type { Task } from '@/types/task'

type NewTask = Pick<Task, 'user_id' | 'title'> &
  Partial<Pick<Task, 'description' | 'priority' | 'due_at' | 'list_id' | 'parent_id'>>

type TaskChanges = Partial<
  Pick<
    Task,
    | 'title'
    | 'description'
    | 'priority'
    | 'due_at'
    | 'list_id'
    | 'is_starred'
    | 'status'
    | 'completed_at'
    | 'deleted_at'
  >
>

export async function listTasks(userId: string): Promise<Task[]> {
  const rows = await db.tasks.where('user_id').equals(userId).toArray()
  return rows
    .filter((task) => !task.deleted_at)
    .sort((a, b) => a.created_at.localeCompare(b.created_at))
}

export async function createTask(input: NewTask): Promise<Task> {
  const title = input.title.trim()
  if (!title) throw new Error('Task title is required')

  const now = new Date().toISOString()
  const task: Task = {
    description: '',
    priority: 0,
    due_at: null,
    list_id: null,
    parent_id: null,
    ...input,
    title,
    id: crypto.randomUUID(),
    status: 'pending',
    start_at: null,
    is_starred: false,
    recurrence_rule: null,
    position: 0,
    created_at: now,
    updated_at: now,
    completed_at: null,
    deleted_at: null,
    version: 0,
    dirty: 1,
  }
  await db.tasks.add(task)
  return task
}

export async function updateTask(id: string, changes: TaskChanges): Promise<void> {
  if (changes.title !== undefined && !changes.title.trim()) {
    throw new Error('Task title is required')
  }
  // the server bumps version when sync pushes this change
  const count = await db.tasks.update(id, {
    ...changes,
    dirty: 1,
    updated_at: new Date().toISOString(),
  })
  if (!count) throw new Error('Task not found')
}

export function setCompleted(id: string, done: boolean) {
  return updateTask(id, {
    status: done ? 'completed' : 'pending',
    completed_at: done ? new Date().toISOString() : null,
  })
}

// Soft delete, including all subtasks
export async function deleteTask(id: string): Promise<void> {
  await db.transaction('rw', db.tasks, async () => {
    const children = await db.tasks.where('parent_id').equals(id).toArray()
    for (const child of children) await deleteTask(child.id)
    await updateTask(id, { deleted_at: new Date().toISOString() })
  })
}
