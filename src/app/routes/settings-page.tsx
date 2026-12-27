import { Link } from 'react-router'
import { navItems } from '@/components/navigation/nav-items'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { Button } from '@/components/ui/button'

export function SettingsPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <div className="space-y-2">
        <h2 className="font-medium">Tema</h2>
        <ThemeToggle />
      </div>
      {/* Phone: pautan ke halaman yang tiada dalam bottom nav */}
      <div className="space-y-2 md:hidden">
        <h2 className="font-medium">Lagi</h2>
        <div className="flex flex-wrap gap-2">
          {navItems.filter((item) => !item.mobile).map(({ path, label, icon: Icon }) => (
            <Button key={path} variant="outline" asChild>
              <Link to={path}>
                <Icon />
                {label}
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
