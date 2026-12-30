import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useAuth } from '@/app/providers/auth-context'
import { navItems } from '@/components/navigation/nav-items'
import { Button } from '@/components/ui/button'
import { getDisplayName } from '@/services/profile.service'

// Phase 2 will fill these with real tasks
const sections = [
  { title: 'Overdue', empty: 'No overdue tasks.' },
  { title: 'Today', empty: 'No tasks for today.' },
  { title: 'Urgent and high', empty: 'No important tasks.' },
  { title: 'Upcoming', empty: 'No upcoming tasks.' },
]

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

  return (
    <div className="max-w-4xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold">{name ? `Hi, ${name}` : 'Hi'}</h1>
        <p className="text-muted-foreground">{today}</p>
      </header>

      <div className="space-y-2">
        <p className="text-sm">Completed today: 0 of 0 tasks</p>
        <progress value={0} max={1} aria-label="Today's progress" className="h-2 w-full" />
      </div>

      <div className="flex flex-wrap gap-2">
        <Button disabled>Add task (Phase 2)</Button>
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
        {sections.map(({ title, empty }) => (
          <section key={title} className="rounded-lg border bg-card p-4">
            <h2 className="font-medium">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{empty}</p>
          </section>
        ))}
      </div>
    </div>
  )
}
