import { POSTS } from '../blog/posts'
import { HIGHLIGHTS, PROFILE, PROFILE_POSTS, slideDuration } from './profile'
import { DATA } from './resume'

describe('profile posts', () => {
  it('fills a 3 × 4 grid: pinned intro and blog first, then newest first', () => {
    expect(PROFILE_POSTS.map((p) => p.title)).toEqual([
      'Hi, I’m Winston.',
      'Building a portfolio that looks back at you',
      'AT&T',
      'Bubble Social',
      'UCLA Schedule Checker',
      'University of Southern California',
      'USC Sol Price School of Public Policy',
      'JoesTable',
      'Traveling Trojan',
      'Cache Simulator',
      'USC Viterbi School of Engineering',
      'National Institutes of Health NIDDK',
    ])
    expect(PROFILE_POSTS.filter((p) => p.pinned).map((p) => p.id)).toEqual(['hi', POSTS[0].slug])
  })

  it('shows AT&T as one post with a slide per role', () => {
    const att = PROFILE_POSTS.find((p) => p.title === 'AT&T')!
    expect(att.slides).toHaveLength(2)
    expect(att.caption.map((c) => c.title)).toEqual(DATA.experience[0].roles.map((r) => r.title))
  })

  it('carries over every company, school, project and blog post exactly once', () => {
    const titles = PROFILE_POSTS.map((p) => p.title)
    const expected = [
      ...DATA.experience.map((c) => c.company),
      ...DATA.education.map((e) => e.school),
      ...DATA.projects.map((p) => p.title),
      ...POSTS.map((p) => p.title),
    ]
    for (const t of expected) expect(titles.filter((x) => x === t), t).toHaveLength(1)
  })

  it('has unique ids, which double as URL hashes', () => {
    const ids = PROFILE_POSTS.map((p) => p.id)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[\w-]+$/)
  })

  it('tags only the organizations', () => {
    expect(PROFILE_POSTS.filter((p) => p.tagged)).toHaveLength(DATA.experience.length + DATA.education.length)
  })
})

describe('highlights', () => {
  it('are Skills, Experience, Projects and Resume', () => {
    expect(HIGHLIGHTS.map((h) => h.title)).toEqual(['Skills', 'Experience', 'Projects', 'Resume'])
  })

  it('give every role, the school and every project a slide', () => {
    const count = (id: string) => HIGHLIGHTS.find((h) => h.id === id)!.slides.length
    const roles = DATA.experience.reduce((n, c) => n + c.roles.length, 0)
    expect(count('experience')).toBe(roles + DATA.education.length)
    expect(count('projects')).toBe(DATA.projects.length)
  })

  it('keeps each slide on screen between 5 and 15 seconds', () => {
    for (const s of HIGHLIGHTS.flatMap((h) => h.slides)) {
      expect(slideDuration(s)).toBeGreaterThanOrEqual(5000)
      expect(slideDuration(s)).toBeLessThanOrEqual(15000)
    }
  })
})

it('expands the bio to exactly the requested copy', () => {
  expect(PROFILE.headline).toBe('AI Engineer @ AT&T | USC ’24')
  expect(PROFILE.more).toEqual([
    'I was born and raised in Portland, OR. I graduated with a B.S. in Computer Science from the University of Southern California.',
    'I’m a Sr. Specialist Member of Technical Staff at AT&T, where I started through the Technology Development Program. I love using technology to build creative solutions that make a real difference, whether automating tedious workflows for my team or teaching new tools. Outside of work, you’ll find me playing basketball, hiking, or trying new food spots.',
  ])
})

it('invites collaboration in the intro post', () => {
  const intro = PROFILE_POSTS.find((p) => p.id === 'hi')!
  expect(intro.caption[0].paragraphs).toEqual([
    'Hi, I’m Winston.',
    DATA.description,
    'I’m always interested in collaboration opportunities and meeting others.',
  ])
})

it('links AT&T to its technology programs page', () => {
  expect(PROFILE_POSTS.find((p) => p.id === 'att')!.links[0].href).toBe('https://www.att.jobs/technology-programs-and-internships')
})
