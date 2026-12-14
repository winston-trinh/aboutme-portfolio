import { PROFILE_POSTS } from '../data/profile'
import { postHash, storyHash } from '../hooks/useHashRoute'
import { asset } from './asset'
import type { SearchEntry } from './searchIndex'

const postFor = (title?: string) => PROFILE_POSTS.find((p) => p.title === title)?.id

/**
 * Where a search result goes on About Me. The results themselves are the classic site's, word for
 * word; only the destinations change, from page sections to the matching bio, highlight or post.
 * `home` is '' on the profile and the profile's URL on other pages.
 */
export function aboutMeHref(entry: SearchEntry, home = ''): string | undefined {
  if (!entry.href) return undefined
  const post = (title?: string) => {
    const id = postFor(title)
    return id ? home + postHash(id) : undefined
  }
  switch (entry.section) {
    case 'About':
      return `${home}#about`
    case 'Skills':
      return home + storyHash('skills')
    case 'Experience':
      return post(entry.subtitle)
    case 'Projects':
    case 'Education':
      return post(entry.title)
    case 'Contact':
    case 'Blog':
      return asset(entry.href)
  }
}
