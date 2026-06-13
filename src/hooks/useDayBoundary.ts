import { useEffect, useRef } from 'react'

/**
 * Calls onNewDay once at local midnight, then re-schedules for the following midnight.
 * Use to trigger a log reset when the calendar date changes.
 */
export function useDayBoundary(onNewDay: () => void): void {
  // Keep a ref so the timeout always calls the latest version of the callback
  const callbackRef = useRef(onNewDay)
  useEffect(() => { callbackRef.current = onNewDay }, [onNewDay])

  useEffect(() => {
    let id: ReturnType<typeof setTimeout>

    function schedule() {
      const now = new Date()
      const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      const delay = tomorrow.getTime() - now.getTime()
      id = setTimeout(() => {
        callbackRef.current()
        schedule()
      }, delay)
    }

    schedule()
    return () => clearTimeout(id)
  }, [])
}
