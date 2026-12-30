import { useLiveQuery } from 'dexie-react-hooks'
import { useState, type FormEvent } from 'react'
import { useAuth } from '@/app/providers/auth-context'
import { TaskItem } from '@/components/task/task-item'
import { Button } from '@/components/ui/button'
import { matchesView, rootOf, topMost, type View } from '@/lib/task-filters'
import { createList, deleteList, getLists } from '@/services/list.service'
import { createTask, listTasks } from '@/services/task.service'
import type { Task } from '@/types/task'

const titles = { all: 'Tasks', inbox: 'Inbox', today: 'Today', upcoming: 'Upcoming' }
const field = 'h-10 min-w-0 rounded-md border bg-card px-3'

export function TasksPage({ view }: { view: View }) {
  const userId = useAuth().session!.user.id
  // The page updates itself when Dexie data changes
  const tasks = useLiveQuery(() => listTasks(userId), [userId])
  const lists = useLiveQuery(() => getLists(userId), [userId]) ?? []
  const [listId, setListId] = useState('')
  const [priority, setPriority] = useState('')
  const [sort, setSort] = useState('created')
  const [error, setError] = useState('')

  const onError = (err: unknown) =>
    setError(err instanceof Error ? err.message : 'Could not save. Please try again.')

  const selected = view === 'all' && lists.some((l) => l.id === listId) ? listId : ''

  async function submit(
    event: FormEvent<HTMLFormElement>,
    action: (name: string) => Promise<unknown>,
  ) {
    event.preventDefault()
    const form = event.currentTarget
    const value = String(new FormData(form).get('value')).trim()
    if (!value) return
    setError('')
    try {
      await action(value)
      form.reset()
    } catch (err) {
      onError(err)
    }
  }

  const addTask = (title: string) => {
    const endOfToday = new Date()
    endOfToday.setHours(23, 59, 0, 0)
    return createTask({
      user_id: userId,
      title,
      list_id: selected || null,
      due_at: view === 'today' ? endOfToday.toISOString() : null,
    })
  }

  const all = tasks ?? []
  const matches = all.filter(
    (t) =>
      matchesView(t, view, all) &&
      (!selected || rootOf(t, all).list_id === selected) &&
      (!priority || t.priority === Number(priority)),
  )
  const roots = topMost(matches, all).sort((a, b) => {
    if (sort === 'priority') return b.priority - a.priority
    if (sort === 'due') return (a.due_at ?? '9').localeCompare(b.due_at ?? '9')
    return 0
  })
  const pending = roots.filter((t) => t.status === 'pending')
  const completed = roots.filter((t) => t.status === 'completed')

  const list = (items: Task[]) => (
    <ul className="divide-y rounded-lg border bg-card">
      {items.map((task) => (
        <TaskItem key={task.id} task={task} all={all} onError={onError} />
      ))}
    </ul>
  )

  return (
    <div className="max-w-2xl space-y-4">
      <h1 className="text-2xl font-semibold">{titles[view]}</h1>

      <div className="flex flex-wrap gap-2">
        {view === 'all' && (
          <select
            aria-label="List"
            value={selected}
            onChange={(e) => setListId(e.target.value)}
            className={field}
          >
            <option value="">All lists</option>
            {lists.map((l) => (
              <option key={l.id} value={l.id}>
                {l.name}
              </option>
            ))}
          </select>
        )}
        <select
          aria-label="Priority filter"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          className={field}
        >
          <option value="">Any priority</option>
          <option value="4">Urgent</option>
          <option value="3">High</option>
          <option value="2">Medium</option>
          <option value="1">Low</option>
        </select>
        <select
          aria-label="Sort by"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className={field}
        >
          <option value="created">Oldest first</option>
          <option value="due">Due date</option>
          <option value="priority">Priority</option>
        </select>
        {selected && (
          <Button
            variant="ghost"
            onClick={() => {
              if (window.confirm('Delete this list? Its tasks move to the Inbox.')) {
                deleteList(selected).catch(onError)
              }
            }}
          >
            Delete list
          </Button>
        )}
      </div>

      {view === 'all' && (
        <form
          onSubmit={(e) =>
            submit(e, async (name) => setListId((await createList(userId, name)).id))
          }
          className="flex gap-2"
        >
          <input
            name="value"
            aria-label="New list"
            placeholder="New list"
            className={`${field} flex-1`}
          />
          <Button type="submit" variant="outline">
            Add list
          </Button>
        </form>
      )}

      {view !== 'upcoming' && (
        <form onSubmit={(e) => submit(e, addTask)} className="flex gap-2">
          <input
            name="value"
            aria-label="New task"
            placeholder="What needs doing?"
            className={`${field} flex-1`}
          />
          <Button type="submit">Add</Button>
        </form>
      )}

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
        <p className="text-muted-foreground">No pending tasks here.</p>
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
