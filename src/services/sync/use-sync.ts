import { liveQuery } from 'dexie'
import { useEffect, useSyncExternalStore } from 'react'
import { db } from '@/lib/db'
import { syncOnce } from './engine'
import { supabaseRemote } from './supabase-remote'

let status = 'Waiting to sync'
const listeners = new Set<() => void>()
function setStatus(next: string) {
  status = next
  listeners.forEach((notify) => notify())
}

let running = false
let again = false

export async function syncNow(userId: string) {
  if (!navigator.onLine) return setStatus('Offline: changes are saved on this device')
  if (running) {
    again = true
    return
  }
  running = true
  setStatus('Syncing…')
  try {
    do {
      again = false
      await syncOnce(supabaseRemote, userId)
    } while (again)
    setStatus(`Last synced ${new Date().toLocaleTimeString('en-MY')}`)
  } catch (err) {
    console.error(err)
    setStatus('Sync failed. Will retry.')
  } finally {
    running = false
  }
}

export function useSyncStatus() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify)
      return () => listeners.delete(notify)
    },
    () => status,
  )
}

export function useAutoSync(userId: string) {
  useEffect(() => {
    const run = () => void syncNow(userId)
    const onVisible = () => document.visibilityState === 'visible' && run()
    run()
    window.addEventListener('online', run)
    document.addEventListener('visibilitychange', onVisible)
    const timer = setInterval(onVisible, 60_000)

    // Push soon after any local change
    let debounce: ReturnType<typeof setTimeout>
    let last = ''
    const watcher = liveQuery(async () => {
      const rows = [...(await db.tasks.toArray()), ...(await db.task_lists.toArray())]
      return rows
        .filter((r) => r.dirty)
        .map((r) => r.id + r.updated_at)
        .join()
    }).subscribe((signature) => {
      if (signature && signature !== last) {
        clearTimeout(debounce)
        debounce = setTimeout(run, 1000)
      }
      last = signature
    })

    return () => {
      window.removeEventListener('online', run)
      document.removeEventListener('visibilitychange', onVisible)
      clearInterval(timer)
      clearTimeout(debounce)
      watcher.unsubscribe()
    }
  }, [userId])
}
