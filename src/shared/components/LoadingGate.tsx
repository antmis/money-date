import { useEffect, useState } from 'react'
import { ConnectionError } from './ConnectionError'
import { PageSkeleton } from './PageSkeleton'

const TIMEOUT_MS = 15_000

/** Spinner that gives up after a while, so an unresponsive server can't spin forever. */
export function LoadingGate() {
  const [timedOut, setTimedOut] = useState(false)

  useEffect(() => {
    const id = setTimeout(() => setTimedOut(true), TIMEOUT_MS)
    return () => clearTimeout(id)
  }, [])

  return timedOut ? <ConnectionError /> : <PageSkeleton />
}
