import {
  CalendarClock,
  CalendarDays,
  ChartColumn,
  House,
  Inbox,
  ListTodo,
  NotebookText,
  Repeat,
  Settings,
  Sun,
  type LucideIcon,
} from 'lucide-react'

export type NavItem = {
  path: string
  label: string
  icon: LucideIcon
  mobile?: boolean // shown in bottom nav
}

export const navItems: NavItem[] = [
  { path: '/', label: 'Dashboard', icon: House, mobile: true },
  { path: '/inbox', label: 'Inbox', icon: Inbox },
  { path: '/today', label: 'Today', icon: Sun },
  { path: '/upcoming', label: 'Upcoming', icon: CalendarClock },
  { path: '/tasks', label: 'Tasks', icon: ListTodo, mobile: true },
  { path: '/notes', label: 'Notes', icon: NotebookText, mobile: true },
  { path: '/calendar', label: 'Calendar', icon: CalendarDays, mobile: true },
  { path: '/habits', label: 'Habits', icon: Repeat },
  { path: '/productivity', label: 'Productivity', icon: ChartColumn },
  { path: '/settings', label: 'Settings', icon: Settings, mobile: true },
]
