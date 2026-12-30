import { ListPlus, Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { formatDue } from '@/lib/date'
import { cn } from '@/lib/utils'
import { createTask, deleteTask, setCompleted } from '@/services/task.service'
import type { Task } from '@/types/task'
import { priorities } from './priority'
import { TaskForm } from './task-form'

type Props = { task: Task; all: Task[]; depth?: number; onError: (err: unknown) => void }

export function TaskItem({ task, all, depth = 0, onError }: Props) {
  const [adding, setAdding] = useState(false)
  const children = all.filter((t) => t.parent_id === task.id)
  const doneCount = children.filter((t) => t.status === 'completed').length
  const [mode, setMode] = useState<'view' | 'edit' | 'delete'>('view')
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000)
    return () => clearInterval(timer)
  }, [])
  const done = task.status === 'completed'

  if (mode === 'edit') {
    return (
      <li>
        <TaskForm task={task} onClose={() => setMode('view')} onError={onError} />
      </li>
    )
  }

  const priority = priorities[task.priority]
  const overdue = !done && task.due_at !== null && new Date(task.due_at).getTime() < now

  async function addSubtask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const title = String(new FormData(form).get('title')).trim()
    if (!title) return
    try {
      await createTask({ user_id: task.user_id, title, parent_id: task.id })
      form.reset()
    } catch (err) {
      onError(err)
    }
  }

  return (
    <li>
      <div className="flex items-center gap-1 p-2">
        <label className="flex min-w-0 flex-1 items-center gap-3 px-2 py-2">
          <input
            type="checkbox"
            checked={done}
            onChange={(e) => setCompleted(task.id, e.target.checked).catch(onError)}
            className="size-5 shrink-0 accent-primary"
          />
          <span className="min-w-0 break-words">
            <span className={cn('block', done && 'text-muted-foreground line-through')}>
              {task.title}
            </span>
            {task.description && (
              <span className="line-clamp-2 block text-sm text-muted-foreground">
                {task.description}
              </span>
            )}
            <span className="flex flex-wrap gap-x-3 text-xs">
              {children.length > 0 && (
                <span className="text-muted-foreground">
                  {doneCount}/{children.length} subtasks
                </span>
              )}
              {task.priority > 0 && <span className={priority.className}>{priority.label}</span>}
              {task.due_at && (
                <span
                  className={overdue ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground'}
                >
                  {overdue && 'Overdue · '}
                  {formatDue(task.due_at)}
                </span>
              )}
            </span>
          </span>
        </label>
        {mode === 'delete' ? (
          <>
            <Button onClick={() => deleteTask(task.id).catch(onError)}>
              {children.length ? 'Delete all' : 'Delete'}
            </Button>
            <Button variant="ghost" onClick={() => setMode('view')}>
              Cancel
            </Button>
          </>
        ) : (
          <>
            {depth < 2 && (
              <Button
                variant="ghost"
                size="icon"
                aria-label="Add subtask"
                onClick={() => setAdding(!adding)}
              >
                <ListPlus />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Edit task"
              onClick={() => setMode('edit')}
            >
              <Pencil />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Delete task"
              onClick={() => setMode('delete')}
            >
              <Trash2 />
            </Button>
          </>
        )}
      </div>

      {(adding || children.length > 0) && (
        <div className="ml-6 border-l pl-1">
          <ul>
            {children.map((child) => (
              <TaskItem key={child.id} task={child} all={all} depth={depth + 1} onError={onError} />
            ))}
          </ul>
          {adding && (
            <form onSubmit={addSubtask} className="flex gap-2 p-2">
              <input
                name="title"
                aria-label="New subtask"
                placeholder="New subtask"
                autoFocus
                required
                onKeyDown={(e) => e.key === 'Escape' && setAdding(false)}
                className="h-10 min-w-0 flex-1 rounded-md border bg-background px-3"
              />
              <Button type="submit">Add</Button>
            </form>
          )}
        </div>
      )}
    </li>
  )
}
