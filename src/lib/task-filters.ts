import type { Task } from '@/types/task'

export type View = 'all' | 'inbox' | 'today' | 'upcoming'

const dayStart = (offset = 0) => {
  const date = new Date()
  date.setHours(0, 0, 0, 0)
  date.setDate(date.getDate() + offset)
  return date.getTime()
}
const due = (t: Task) => (t.due_at ? new Date(t.due_at).getTime() : null)

export const isOverdue = (t: Task) =>
  t.status === 'pending' && due(t) !== null && due(t)! < Date.now()
export const isDueToday = (t: Task) =>
  due(t) !== null && due(t)! >= dayStart() && due(t)! < dayStart(1)
export const isUpcoming = (t: Task) => due(t) !== null && due(t)! >= dayStart(1)

export function rootOf(task: Task, all: Task[]): Task {
  const parent = all.find((t) => t.id === task.parent_id)
  return parent ? rootOf(parent, all) : task
}

export function matchesView(task: Task, view: View, all: Task[]) {
  if (view === 'today') return isDueToday(task) || isOverdue(task)
  if (view === 'upcoming') return isUpcoming(task)
  if (view === 'inbox') return !rootOf(task, all).list_id
  return true
}

// Drop matches already shown under a matching parent
export function topMost(matches: Task[], all: Task[]) {
  const ids = new Set(matches.map((t) => t.id))
  const covered = (t: Task): boolean => {
    const parent = all.find((p) => p.id === t.parent_id)
    return !!parent && (ids.has(parent.id) || covered(parent))
  }
  return matches.filter((t) => !covered(t))
}
