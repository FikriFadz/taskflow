import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { DashboardPage } from '@/modules/dashboard/dashboard-page'
import { AppLayout } from '@/app/layouts/app-layout'
import { LoginPage } from '@/app/routes/login-page'
import { ProtectedRoute } from '@/app/routes/protected-route'
import { PlaceholderPage } from '@/app/routes/placeholder-page'
import { SettingsPage } from '@/app/routes/settings-page'
import { navItems } from '@/components/navigation/nav-items'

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
                element={
                  path === '/' ? (
                    <DashboardPage />
                  ) : path === '/settings' ? (
                    <SettingsPage />
                  ) : (
                    <PlaceholderPage title={label} />
                  )
                }
              />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
