import { Pencil, Trash2 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { deleteTask, setCompleted, updateTask } from '@/services/task.service'
import type { Task } from '@/types/task'

export function TaskItem({ task, onError }: { task: Task; onError: (err: unknown) => void }) {
  const [mode, setMode] = useState<'view' | 'edit' | 'delete'>('view')
  const done = task.status === 'completed'

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = String(new FormData(event.currentTarget).get('title')).trim()
    if (!title) return
    try {
      await updateTask(task.id, { title })
      setMode('view')
    } catch (err) {
      onError(err)
    }
  }

  if (mode === 'edit') {
    return (
      <li className="p-2">
        <form onSubmit={save} className="flex gap-2">
          <input
            name="title"
            aria-label="Tajuk task"
            defaultValue={task.title}
            autoFocus
            required
            onKeyDown={(e) => e.key === 'Escape' && setMode('view')}
            className="h-10 min-w-0 flex-1 rounded-md border bg-background px-3"
          />
          <Button type="submit">Simpan</Button>
          <Button type="button" variant="ghost" onClick={() => setMode('view')}>
            Batal
          </Button>
        </form>
      </li>
    )
  }

  return (
    <li className="flex items-center gap-2 p-2">
      <label className="flex min-w-0 flex-1 items-center gap-3 px-2 py-2">
        <input
          type="checkbox"
          checked={done}
          onChange={(e) => setCompleted(task.id, e.target.checked).catch(onError)}
          className="size-5 shrink-0 accent-primary"
        />
        <span className={cn('break-words', done && 'text-muted-foreground line-through')}>
          {task.title}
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
