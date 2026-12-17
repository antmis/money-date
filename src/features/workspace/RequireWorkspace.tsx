import { useWorkspace } from './WorkspaceContext'
import { ConnectionError, LoadingGate } from '@/shared/components'

export function RequireWorkspace({ children }: { children: React.ReactNode }) {
  const { loading, connectionError } = useWorkspace()
  if (loading) return <LoadingGate />
  if (connectionError) return <ConnectionError />
  return <>{children}</>
}
