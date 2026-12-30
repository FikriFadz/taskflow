import type { Session } from '@supabase/supabase-js'
import { createContext, useContext } from 'react'

export const AuthContext = createContext<{ session: Session | null; loading: boolean } | null>(null)

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
