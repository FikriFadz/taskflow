import { NavLink, Outlet } from 'react-router'
import { useAuth } from '@/app/providers/auth-context'
import { useAutoSync } from '@/services/sync/use-sync'
import { navItems } from '@/components/navigation/nav-items'
import { cn } from '@/lib/utils'

export function AppLayout() {
  useAutoSync(useAuth().session!.user.id)

  return (
    <div className="min-h-dvh md:flex">
      <nav
        aria-label="Utama"
        className="sticky top-0 hidden h-dvh w-60 shrink-0 space-y-1 overflow-y-auto border-r bg-card p-3 md:block"
      >
        <p className="px-3 py-2 text-lg font-semibold">TaskFlow</p>
        {navItems.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm hover:bg-accent',
                isActive && 'bg-accent font-medium text-primary',
              )
            }
          >
            <Icon className="size-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <main className="min-w-0 flex-1 px-4 pt-[calc(1.5rem+env(safe-area-inset-top))] pb-28 md:px-8 md:pb-8">
        <Outlet />
      </main>

      <nav
        aria-label="Bawah"
        className="fixed inset-x-0 bottom-0 flex border-t bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        {navItems
          .filter((item) => item.mobile)
          .map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                cn(
                  'flex min-h-14 flex-1 flex-col items-center justify-center gap-1 text-xs text-muted-foreground',
                  isActive && 'font-medium text-primary',
                )
              }
            >
              <Icon className="size-5" />
              {path === '/' ? 'Home' : label}
            </NavLink>
          ))}
      </nav>
    </div>
  )
}
