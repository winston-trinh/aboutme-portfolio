import { useCallback, useState } from 'react'

function load(key: string): Set<string> {
  try {
    const v = JSON.parse(localStorage.getItem(key) ?? '[]')
    return new Set(Array.isArray(v) ? v.map(String) : [])
  } catch {
    return new Set()
  }
}

/** A per-visitor set of ids (liked posts, saved posts) remembered in this browser only. */
export function useStoredFlag(key: string, id: string) {
  const [on, setOn] = useState(() => load(key).has(id))

  const set = useCallback(
    (value: boolean) => {
      const ids = load(key)
      if (value) ids.add(id)
      else ids.delete(id)
      try {
        localStorage.setItem(key, JSON.stringify([...ids]))
      } catch {
        // Not persisted; the state still applies on this page.
      }
      setOn(value)
    },
    [key, id],
  )

  return [on, set] as const
}
