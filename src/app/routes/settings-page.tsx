import { Link } from 'react-router'
import { navItems } from '@/components/navigation/nav-items'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/app/providers/auth-context'
import { syncNow, useSyncStatus } from '@/services/sync/use-sync'
import { signOut } from '@/services/auth.service'

export function SettingsPage() {
  const { session } = useAuth()
  const syncStatus = useSyncStatus()

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="space-y-2">
        <h2 className="font-medium">Theme</h2>
        <ThemeToggle />
      </div>
      <div className="space-y-2">
        <h2 className="font-medium">Sync</h2>
        <p className="text-sm text-muted-foreground">{syncStatus}</p>
        <Button variant="outline" onClick={() => syncNow(session!.user.id)}>
          Sync now
        </Button>
      </div>
      {/* Phone: links to pages not in the bottom nav */}
      <div className="space-y-2 md:hidden">
        <h2 className="font-medium">More</h2>
        <div className="flex flex-wrap gap-2">
          {navItems
            .filter((item) => !item.mobile)
            .map(({ path, label, icon: Icon }) => (
              <Button key={path} variant="outline" asChild>
                <Link to={path}>
                  <Icon />
                  {label}
                </Link>
              </Button>
            ))}
        </div>
      </div>
      <div className="space-y-2">
        <h2 className="font-medium">Account</h2>
        <p className="text-sm text-muted-foreground">{session?.user.email}</p>
        <Button variant="outline" onClick={() => signOut().catch(console.error)}>
          Sign out
        </Button>
      </div>
    </section>
  )
}
