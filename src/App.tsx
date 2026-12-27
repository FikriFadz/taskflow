import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import { AppLayout } from '@/app/layouts/app-layout'
import { PlaceholderPage } from '@/app/routes/placeholder-page'
import { SettingsPage } from '@/app/routes/settings-page'
import { navItems } from '@/components/navigation/nav-items'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          {navItems.map(({ path, label }) => (
            <Route
              key={path}
              path={path}
              element={path === '/settings' ? <SettingsPage /> : <PlaceholderPage title={label} />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
