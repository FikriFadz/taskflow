import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from '@/app/layouts/app-layout'
import { LoginPage } from '@/app/routes/login-page'
import { PlaceholderPage } from '@/app/routes/placeholder-page'
import { ProtectedRoute } from '@/app/routes/protected-route'
import { SettingsPage } from '@/app/routes/settings-page'
import { navItems } from '@/components/navigation/nav-items'
import { DashboardPage } from '@/modules/dashboard/dashboard-page'
import { TasksPage } from '@/modules/tasks/tasks-page'

const pages: Record<string, React.ReactNode> = {
  '/': <DashboardPage />,
  '/tasks': <TasksPage key="all" view="all" />,
  '/inbox': <TasksPage key="inbox" view="inbox" />,
  '/today': <TasksPage key="today" view="today" />,
  '/upcoming': <TasksPage key="upcoming" view="upcoming" />,
  '/settings': <SettingsPage />,
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            {navItems.map(({ path, label }) => (
              <Route
                key={path}
                path={path}
                element={pages[path] ?? <PlaceholderPage title={label} />}
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
