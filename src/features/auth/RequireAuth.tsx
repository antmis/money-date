import { Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import { ConnectionError, LoadingGate } from '@/shared/components'

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user, loading, connectionError } = useAuth()

  if (loading) return <LoadingGate />
  if (!user && connectionError) return <ConnectionError />
  if (!user) return <Navigate to="/login" replace />
  return <>{children}</>
}
