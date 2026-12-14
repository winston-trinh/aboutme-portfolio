import { useCallback, useState } from 'react'

export const FOLLOW_KEY = 'aboutme:following'

function read(): boolean {
  try {
    return localStorage.getItem(FOLLOW_KEY) === '1'
  } catch {
    return false
  }
}

function write(following: boolean) {
  try {
    if (following) localStorage.setItem(FOLLOW_KEY, '1')
    else localStorage.removeItem(FOLLOW_KEY)
  } catch {
    // Storage can be blocked; the visitor just follows again next time.
  }
}

/** A public account: following is a one-tap toggle, remembered across visits. */
export function useFollow() {
  const [following, setFollowing] = useState(read)

  const follow = useCallback(() => {
    write(true)
    setFollowing(true)
  }, [])
  const unfollow = useCallback(() => {
    write(false)
    setFollowing(false)
  }, [])

  return { following, follow, unfollow }
}
