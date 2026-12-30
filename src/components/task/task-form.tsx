import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { fromInputValue, toInputValue } from '@/lib/date'
import { getLists } from '@/services/list.service'
import { updateTask } from '@/services/task.service'
import type { Priority, Task } from '@/types/task'
import { priorities } from './priority'

const field = 'w-full rounded-md border bg-background px-3 text-base'

type Props = { task: Task; onClose: () => void; onError: (err: unknown) => void }

export function TaskForm({ task, onClose, onError }: Props) {
  const [initialDue] = useState(() => toInputValue(task.due_at))

  const lists = useLiveQuery(() => getLists(task.user_id), [task.user_id])

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const title = String(form.get('title')).trim()
    if (!title) return
    const due = String(form.get('due'))
    try {
      await updateTask(task.id, {
        ...(!task.parent_id && lists && { list_id: String(form.get('list')) || null }),
        title,
        description: String(form.get('description')).trim(),
        priority: Number(form.get('priority')) as Priority,
        // Keep the original value if the date was not touched
        ...(due !== initialDue && { due_at: fromInputValue(due) }),
      })
      onClose()
    } catch (err) {
      onError(err)
    }
  }

  return (
    <form
      onSubmit={save}
      onKeyDown={(e) => e.key === 'Escape' && onClose()}
      className="space-y-3 p-3"
    >
      <label className="block space-y-1 text-sm">
        <span>Title</span>
        <input
          name="title"
          defaultValue={task.title}
          autoFocus
          required
          className={`${field} h-10`}
        />
      </label>
      <label className="block space-y-1 text-sm">
        <span>Description</span>
        <textarea
          name="description"
          defaultValue={task.description}
          rows={3}
          className={`${field} py-2`}
        />
      </label>
      {!task.parent_id && lists && (
        <label className="block space-y-1 text-sm">
          <span>List</span>
          <select name="list" defaultValue={task.list_id ?? ''} className={`${field} h-10`}>
            <option value="">Inbox</option>
            {lists.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block space-y-1 text-sm">
          <span>Priority</span>
          <select name="priority" defaultValue={task.priority} className={`${field} h-10`}>
            {priorities.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1 text-sm">
          <span>Due date</span>
          <input
            name="due"
            type="datetime-local"
            defaultValue={initialDue}
            className={`${field} h-10`}
          />
        </label>
      </div>
      <div className="flex gap-2">
        <Button type="submit">Save</Button>
        <Button type="button" variant="ghost" onClick={onClose}>
          Cancel
        </Button>
      </div>
    </form>
  )
}
