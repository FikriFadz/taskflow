import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/app/providers/auth-context'

export function ProtectedRoute() {
  const { session, loading } = useAuth()
  if (loading) return <p className="p-6 text-muted-foreground">Memuatkan…</p>
  return session ? <Outlet /> : <Navigate to="/login" replace />
}
