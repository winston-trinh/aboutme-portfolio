import { useCallback, useEffect, useRef, useState } from 'react'

export type Route = { type: 'post'; id: string } | { type: 'story'; id: string } | null

export function parseHash(hash: string): Route {
  const m = /^#([ps])\/([\w-]+)$/.exec(hash)
  if (!m) return null
  return { type: m[1] === 'p' ? 'post' : 'story', id: m[2] }
}

export const postHash = (id: string) => `#p/${id}`
export const storyHash = (id: string) => `#s/${id}`

/**
 * Overlays live in the URL hash (#p/<post>, #s/<highlight>) so links are shareable and the
 * browser's Back button closes them. Opening is a plain link, which pushes a history entry.
 */
export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(location.hash))
  // True when the overlay was opened from this page, so Back returns to it.
  const pushed = useRef(false)

  useEffect(() => {
    let prev = parseHash(location.hash)
    const onChange = () => {
      const next = parseHash(location.hash)
      if (next && !prev) pushed.current = true
      if (!next) pushed.current = false
      prev = next
      setRoute(next)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  /** Swap the overlay's content without adding a history entry (next post, next highlight). */
  const replace = useCallback((hash: string) => {
    history.replaceState(history.state, '', hash || location.pathname + location.search)
    setRoute(parseHash(hash))
  }, [])

  const close = useCallback(() => {
    if (pushed.current) {
      pushed.current = false
      history.back()
    } else {
      replace('')
    }
  }, [replace])

  return { route, replace, close }
}
