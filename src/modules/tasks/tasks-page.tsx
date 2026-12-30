import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type FormEvent } from 'react'
import { useAuth } from '@/app/providers/auth-context'
import { TaskItem } from '@/components/task/task-item'
import { Button } from '@/components/ui/button'
import { createTask, listTasks } from '@/services/task.service'
import type { Task } from '@/types/task'

export function TasksPage() {
  const userId = useAuth().session!.user.id
  // The list updates itself when Dexie data changes
  const tasks = useLiveQuery(() => listTasks(userId), [userId])
  const [title, setTitle] = useState('')
  const [error, setError] = useState('')

  const onError = (err: unknown) =>
    setError(err instanceof Error ? err.message : 'Could not save. Please try again.')

  async function add(event: FormEvent) {
    event.preventDefault()
    if (!title.trim()) return
    setError('')
    try {
      await createTask({ user_id: userId, title })
      setTitle('')
    } catch (err) {
      onError(err)
    }
  }

  const pending = tasks?.filter((t) => !t.parent_id && t.status === 'pending') ?? []
  const completed = tasks?.filter((t) => !t.parent_id && t.status === 'completed') ?? []

  const list = (items: Task[]) => (
    <ul className="divide-y rounded-lg border bg-card">
      {items.map((task) => (
        <TaskItem key={task.id} task={task} all={tasks ?? []} onError={onError} />
      ))}
    </ul>
  )

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <form onSubmit={add} className="flex gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          aria-label="New task"
          placeholder="What needs doing?"
          className="h-10 min-w-0 flex-1 rounded-md border bg-card px-3"
        />
        <Button type="submit">Add</Button>
      </form>

      {error && (
        <p role="alert" className="text-sm text-red-600 dark:text-red-400">
          {error}
        </p>
      )}

      {!tasks ? (
        <p className="text-muted-foreground">Loading…</p>
      ) : pending.length ? (
        list(pending)
      ) : (
        <p className="text-muted-foreground">No pending tasks. Add one above.</p>
      )}

      {completed.length > 0 && (
        <details className="space-y-2">
          <summary className="cursor-pointer text-sm font-medium">
            Completed ({completed.length})
          </summary>
          {list(completed)}
        </details>
      )}
    </div>
  )
}
