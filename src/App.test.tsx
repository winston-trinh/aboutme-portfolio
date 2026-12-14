import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import App from './App'
import { NOTE_KEY } from './components/Profile'
import { HIGHLIGHTS, PROFILE, PROFILE_POSTS } from './data/profile'
import { FOLLOW_KEY } from './hooks/useFollow'
import { asset } from './lib/asset'
import { setMedia } from './test/setup'

const DESKTOP = '(min-width: 768px)'

/** Follow an in-page link the way a browser would: set the hash, fire hashchange. */
function go(hash: string) {
  act(() => {
    history.pushState(null, '', hash)
    window.dispatchEvent(new HashChangeEvent('hashchange'))
  })
}

describe('public account', () => {
  it('opens straight to the profile, highlights and posts', () => {
    render(<App />)
    const header = screen.getByRole('heading', { level: 1, name: PROFILE.handle }).closest('header')!
    expect(within(header).getByRole('img', { name: /Portrait of Winston Trinh/ })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Highlights' })).toBeInTheDocument()
    expect(within(screen.getByRole('list', { name: 'Posts' })).getAllByRole('link')).toHaveLength(PROFILE_POSTS.length)
    expect(screen.queryByText(/private/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /request|log in|sign up/i })).not.toBeInTheDocument()
  })

  it('follows in one tap and counts the new follower', () => {
    render(<App />)
    expect(screen.getByText(String(PROFILE.followers))).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Follow' }))
    expect(screen.getByRole('button', { name: /Following/ })).toBeInTheDocument()
    expect(screen.getByText(String(PROFILE.followers + 1))).toBeInTheDocument()
    expect(localStorage.getItem(FOLLOW_KEY)).toBe('1')
  })

  it('remembers following, and unfollowing keeps everything visible', () => {
    localStorage.setItem(FOLLOW_KEY, '1')
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /Following/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Unfollow' }))
    expect(screen.getByRole('button', { name: 'Follow' })).toBeInTheDocument()
    expect(screen.getByRole('list', { name: 'Posts' })).toBeInTheDocument()
    expect(localStorage.getItem(FOLLOW_KEY)).toBeNull()
  })
})

describe('bio', () => {
  it('shows the headline, and “more” adds the two About paragraphs', () => {
    render(<App />)
    const bio = screen.getByText(PROFILE.headline, { exact: false })
    expect(bio).not.toHaveTextContent('Portland')
    fireEvent.click(within(bio).getByRole('button', { name: '… more' }))
    expect(bio.textContent).toBe([PROFILE.headline, ...PROFILE.more].join('\n'))
    expect(within(bio).queryByRole('button')).not.toBeInTheDocument()
  })
})

describe('note', () => {
  it('closes from its X and stays closed for the session', () => {
    render(<App />)
    expect(screen.getByText(/I’ll keep an eye on it/)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Close note' }))
    expect(screen.queryByText(/I’ll keep an eye on it/)).not.toBeInTheDocument()
    expect(sessionStorage.getItem(NOTE_KEY)).toBe('1')
  })

  it('stays hidden after reloading within the session', () => {
    sessionStorage.setItem(NOTE_KEY, '1')
    render(<App />)
    expect(screen.queryByText(/I’ll keep an eye on it/)).not.toBeInTheDocument()
  })
})

describe('search', () => {
  it('sits in the top bar and opens a post from its results', async () => {
    setMedia(DESKTOP, true)
    render(<App />)
    const box = screen.getByRole('combobox', { name: /Search/ })
    fireEvent.focus(box)
    fireEvent.change(box, { target: { value: 'joestable' } })
    const option = screen.getByRole('option', { name: /JoesTable/ })
    expect(option).toHaveAttribute('href', '#p/joestable')
  })
})

describe('quick links', () => {
  it('puts Send email, GitHub, LinkedIn, Resume and Blog in the bottom bar', () => {
    render(<App />)
    const links = within(screen.getByRole('navigation', { name: 'Quick links' })).getAllByRole('link')
    expect(links.map((l) => l.getAttribute('aria-label'))).toEqual(['Send Email', 'GitHub', 'LinkedIn', 'Resume', 'Blog'])
    expect(links[0].getAttribute('href')).toMatch(/^mailto:winstontrinh4@gmail\.com\?subject=Website%20Inquiry/)
    expect(links[3]).toHaveAttribute('href', asset('/resume_winston_trinh.pdf'))
    expect(links[3]).toHaveAttribute('target', '_blank')
    expect(links[4]).toHaveAttribute('href', asset('/blog/'))
    expect(links[4]).not.toHaveAttribute('target')
  })

  it('makes Message an email link', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: 'Message' }).getAttribute('href')).toMatch(/^mailto:/)
  })
})

describe('posts', () => {
  it('opens a post in a modal on desktop and steps to the next one', () => {
    setMedia(DESKTOP, true)
    render(<App />)
    go('#p/bubble-social')
    const dialog = screen.getByRole('dialog', { name: 'Bubble Social' })
    expect(within(dialog).getByText('#PostgreSQL #PLSQL', { exact: false })).toBeInTheDocument()
    fireEvent.click(within(dialog).getByRole('button', { name: 'Next post' }))
    expect(screen.getByRole('dialog', { name: 'UCLA Schedule Checker' })).toBeInTheDocument()
    expect(location.hash).toBe('#p/ucla-schedule-checker')
  })

  it('opens the feed on phones, starting from the tapped post', () => {
    setMedia(DESKTOP, false)
    render(<App />)
    go('#p/joestable')
    const feed = screen.getByRole('dialog', { name: 'Posts' })
    expect(within(feed).getAllByRole('article')).toHaveLength(PROFILE_POSTS.length)
  })

  it('likes a post by double-clicking its media', () => {
    setMedia(DESKTOP, true)
    render(<App />)
    go('#p/cache-simulator')
    const dialog = screen.getByRole('dialog', { name: 'Cache Simulator' })
    expect(within(dialog).getByText('Be the first to like this')).toBeInTheDocument()
    fireEvent.doubleClick(within(dialog).getByRole('img', { name: 'Cache Simulator screenshot' }))
    expect(within(dialog).getByRole('button', { name: 'Like' })).toHaveAttribute('aria-pressed', 'true')
    expect(within(dialog).getByText('Liked by you')).toBeInTheDocument()
  })

  it('shows only organizations under Tagged', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('tab', { name: 'Tagged' }))
    const tiles = within(screen.getByRole('list', { name: 'Tagged posts' })).getAllByRole('link')
    expect(tiles.map((t) => t.getAttribute('aria-label'))).toEqual(PROFILE_POSTS.filter((p) => p.tagged).map((p) => p.title))
  })

  it('opens a shared link on arrival', () => {
    history.replaceState(null, '', '#p/joestable')
    setMedia(DESKTOP, true)
    render(<App />)
    expect(screen.getByRole('dialog', { name: 'JoesTable' })).toBeInTheDocument()
  })
})

describe('stories', () => {
  const progress = () => screen.getByTestId('story-progress')

  it('plays a highlight slide by slide, then moves on to the next highlight', () => {
    render(<App />)
    go('#s/experience')
    const experience = HIGHLIGHTS.find((h) => h.id === 'experience')!
    expect(screen.getByRole('dialog', { name: 'Experience highlight' })).toBeInTheDocument()
    expect(screen.getByText(`1/${experience.slides.length}`)).toBeInTheDocument()

    fireEvent.animationEnd(progress())
    expect(screen.getByText(`2/${experience.slides.length}`)).toBeInTheDocument()

    for (let i = 1; i < experience.slides.length; i++) fireEvent.animationEnd(progress())
    expect(screen.getByRole('dialog', { name: 'Projects highlight' })).toBeInTheDocument()
    expect(location.hash).toBe('#s/projects')
  })

  it('pauses, and responds to the arrow keys', () => {
    render(<App />)
    go('#s/projects')
    fireEvent.click(screen.getByRole('button', { name: 'Pause' }))
    expect(progress().style.animationPlayState).toBe('paused')
    expect(screen.getByRole('button', { name: 'Play' })).toHaveAttribute('aria-pressed', 'true')

    fireEvent.keyDown(window, { key: 'ArrowRight' })
    expect(screen.getByText('2/5')).toBeInTheDocument()
    fireEvent.keyDown(window, { key: 'ArrowLeft' })
    expect(screen.getByText('1/5')).toBeInTheDocument()
  })

  it('lets you drag skills around without changing slides', () => {
    render(<App />)
    go('#s/skills')
    const cloud = screen.getByRole('list', { name: 'Skills' })
    fireEvent.pointerOver(cloud)
    expect(progress().style.animationPlayState).toBe('paused')
    fireEvent.pointerDown(within(cloud).getByText('Python'), { pointerType: 'mouse', button: 0 })
    fireEvent.pointerUp(within(cloud).getByText('Python'), { pointerType: 'mouse' })
    expect(screen.getByRole('dialog', { name: 'Skills highlight' })).toBeInTheDocument()
  })

  it('closes with the close button by going back, so the URL returns to the profile', async () => {
    render(<App />)
    go('#s/skills')
    fireEvent.click(within(screen.getByRole('dialog')).getByRole('button', { name: 'Close' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(location.hash).toBe('')
  })

  it('opens the résumé PDF from the Resume highlight', () => {
    render(<App />)
    go('#s/resume')
    expect(within(screen.getByRole('dialog')).getByRole('link', { name: 'Resume' })).toHaveAttribute('href', asset('/resume_winston_trinh.pdf'))
  })
})
