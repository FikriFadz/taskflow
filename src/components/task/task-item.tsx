import { Pencil, Trash2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { formatDue } from '@/lib/date'
import { cn } from '@/lib/utils'
import { deleteTask, setCompleted } from '@/services/task.service'
import type { Task } from '@/types/task'
import { priorities } from './priority'
import { TaskForm } from './task-form'

export function TaskItem({ task, onError }: { task: Task; onError: (err: unknown) => void }) {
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

  return (
    <li className="flex items-center gap-2 p-2">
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
            {task.priority > 0 && <span className={priority.className}>{priority.label}</span>}
            {task.due_at && (
              <span
                className={overdue ? 'text-red-600 dark:text-red-400' : 'text-muted-foreground'}
              >
                {overdue && 'Lewat · '}
                {formatDue(task.due_at)}
              </span>
            )}
          </span>
        </span>
      </label>
      {mode === 'delete' ? (
        <>
          <Button onClick={() => deleteTask(task.id).catch(onError)}>Padam</Button>
          <Button variant="ghost" onClick={() => setMode('view')}>
            Batal
          </Button>
        </>
      ) : (
        <>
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
            aria-label="Padam task"
            onClick={() => setMode('delete')}
          >
            <Trash2 />
          </Button>
        </>
      )}
    </li>
  )
}
