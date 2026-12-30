import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@/app/providers/auth-context'
import { navItems } from '@/components/navigation/nav-items'
import { Button } from '@/components/ui/button'
import { isDueToday, isOverdue, isUpcoming } from '@/lib/task-filters'
import { listTasks } from '@/services/task.service'
import { getDisplayName } from '@/services/profile.service'

const shortcuts = navItems.filter((item) => ['/tasks', '/notes', '/calendar'].includes(item.path))

export function DashboardPage() {
  const { session } = useAuth()
  const userId = session?.user.id
  const [name, setName] = useState('')

  useEffect(() => {
    if (!userId) return
    getDisplayName(userId)
      .then((value) => setName(value ?? ''))
      .catch(console.error)
  }, [userId])

  const [today] = useState(() =>
    new Intl.DateTimeFormat('en-MY', { dateStyle: 'full' }).format(new Date()),
  )

  const tasks = useLiveQuery(() => listTasks(userId!), [userId]) ?? []
  const pending = tasks.filter((t) => t.status === 'pending')
  const dueToday = tasks.filter(isDueToday)
  const done = dueToday.filter((t) => t.status === 'completed').length
  const sections = [
    { title: 'Overdue', to: '/today', items: pending.filter(isOverdue) },
    { title: 'Today', to: '/today', items: pending.filter(isDueToday) },
    { title: 'Urgent and high', to: '/tasks', items: pending.filter((t) => t.priority >= 3) },
    { title: 'Upcoming', to: '/upcoming', items: pending.filter(isUpcoming) },
  ]

  return (
    <div className="max-w-4xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">{name ? `Hi, ${name}` : 'Hi'}</h1>
        <p className="text-muted-foreground">{today}</p>
      </header>

      <div className="space-y-2">
        <p className="text-sm">
          Due today: {done} of {dueToday.length} completed
        </p>
        <progress
          value={done}
          max={dueToday.length || 1}
          aria-label="Today's progress"
          className="h-2 w-full"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button asChild>
          <Link to="/today">Add task</Link>
        </Button>
        {shortcuts.map(({ path, label, icon: Icon }) => (
          <Button key={path} variant="outline" asChild>
            <Link to={path}>
              <Icon />
              {label}
            </Link>
          </Button>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {sections.map(({ title, to, items }) => (
          <section key={title} className="rounded-lg border bg-card p-4">
            <h2 className="font-medium">
              <Link to={to}>
                {title} ({items.length})
              </Link>
            </h2>
            <ul className="mt-2 space-y-1 text-sm">
              {items.slice(0, 5).map((t) => (
                <li key={t.id} className="break-words">
                  {t.title}
                </li>
              ))}
              {!items.length && <li className="text-muted-foreground">Nothing here.</li>}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
