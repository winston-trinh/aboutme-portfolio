import { POSTS, postUrl } from '../blog/posts'
import { asset } from '../lib/asset'
import { hashtag, monthYear, shortDate, stripLinks } from '../lib/text'
import type { Company, Education, Project, Role } from './resume'
import { DATA } from './resume'

/** Instagram-style profile details layered on top of the résumé data. */
export const PROFILE = {
  handle: 'winstontrinh',
  name: DATA.name,
  headline: 'AI Engineer @ AT&T | USC ’24',
  /** The "… more" text: the classic About summary without its links. */
  more: DATA.summary.map(stripLinks),
  location: DATA.location,
  locationLink: DATA.locationLink,
  // Placeholders; the visitor adds one to followers while following.
  followers: 121,
  following: 180,
}

const email = DATA.social.find((s) => s.name === 'Email')!
const address = new URL(email.url).pathname

export const MESSAGE_URL = email.url

/** A prefilled email about one post or highlight. */
export function emailAbout(subject: string): string {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent('Hi Winston,\r\n\r\n')}`
}

export interface Tint {
  bg: string
  ink: string
}

const TINTS: Record<string, Tint> = {
  'AT&T': { bg: 'linear-gradient(160deg, #00a8e0, #0057b8)', ink: '#ffffff' },
  'USC Sol Price School of Public Policy': { bg: 'linear-gradient(160deg, #262626, #000000)', ink: '#ffcc00' },
  'USC Viterbi School of Engineering': { bg: 'linear-gradient(160deg, #b31b1b, #7a0000)', ink: '#ffcc00' },
  'National Institutes of Health NIDDK': { bg: 'linear-gradient(160deg, #3f7fb5, #20456e)', ink: '#ffffff' },
  'University of Southern California': { bg: 'linear-gradient(160deg, #9d2235, #5e0f1c)', ink: '#ffcc00' },
}

export const tintFor = (org: string): Tint => TINTS[org] ?? { bg: 'linear-gradient(160deg, #515bd4, #8134af)', ink: '#ffffff' }

// ---------------------------------------------------------------- posts

export type Media =
  | { kind: 'face' }
  | { kind: 'image'; src: string; alt: string; width: number; height: number; fit: 'cover' | 'contain' }
  | { kind: 'org'; logo: string; org: string; title: string; dates: string; tint: Tint }

export interface CaptionSection {
  title?: string
  meta?: string
  paragraphs?: string[]
  bullets?: string[]
}

export interface PostLink {
  label: string
  href: string
}

export interface Post {
  id: string
  title: string
  pinned?: boolean
  /** Shown under TAGGED: organizations that "tagged" Winston. */
  tagged?: boolean
  location?: string
  /** Display date, e.g. 'Oct 2026'. Empty for the intro. */
  date: string
  slides: Media[]
  caption: CaptionSection[]
  links: PostLink[]
  hashtags: string[]
}

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

const IMAGE_SIZES: Record<string, [number, number]> = {
  '/bubble.webp': [1200, 675],
  '/ucla.webp': [1200, 475],
  '/joestable.webp': [1200, 673],
  '/traveling_trojan.webp': [945, 659],
  '/cache_sim.webp': [909, 577],
  '/blog/gaze-grid.webp': [768, 768],
}

function image(src: string, alt: string): Media {
  const [width, height] = IMAGE_SIZES[src] ?? [1200, 900]
  return { kind: 'image', src: asset(src), alt, width, height, fit: 'contain' }
}

const roleDates = (r: Role) => `${shortDate(r.start)} – ${shortDate(r.end)}`

function companyPost(c: Company): Post & { sort: number } {
  const tint = tintFor(c.company)
  const [first] = c.roles
  return {
    id: slug(c.company),
    title: c.company,
    tagged: true,
    location: first.location,
    date: shortDate(first.start),
    sort: monthYear(first.start),
    slides: c.roles.map((r) => ({ kind: 'org', logo: asset(c.logoUrl), org: c.company, title: r.title, dates: roleDates(r), tint })),
    caption: c.roles.map((r) => ({ title: r.title, meta: `${r.location} · ${r.start} – ${r.end}`, bullets: r.bullets })),
    links: [{ label: c.company, href: c.href }],
    hashtags: [],
  }
}

function educationPost(e: Education): Post & { sort: number } {
  return {
    id: slug(e.school),
    title: e.school,
    tagged: true,
    date: shortDate(e.end),
    sort: monthYear(e.end),
    slides: [{ kind: 'org', logo: asset(e.logoUrl), org: e.school, title: e.degree, dates: `Graduated ${e.end}`, tint: tintFor(e.school) }],
    caption: [{ title: e.degree, meta: `Graduated ${e.end}`, paragraphs: [e.description] }],
    links: [{ label: e.school, href: e.href }],
    hashtags: [],
  }
}

function projectPost(p: Project): Post & { sort: number } {
  return {
    id: slug(p.title),
    title: p.title,
    date: shortDate(p.dates),
    sort: monthYear(p.dates),
    slides: [image(p.image, `${p.title} screenshot`)],
    caption: [{ title: p.title, paragraphs: [p.description] }],
    links: p.links.map((l) => ({ label: l.type === 'Source' ? 'Source on GitHub' : new URL(l.href).host, href: l.href })),
    hashtags: p.technologies.map(hashtag),
  }
}

const INTRO: Post = {
  id: 'hi',
  title: 'Hi, I’m Winston.',
  pinned: true,
  date: '',
  slides: [{ kind: 'face' }],
  caption: [
    {
      paragraphs: [
        'Hi, I’m Winston.',
        DATA.description,
        'I’m always interested in collaboration opportunities and meeting others.',
      ],
    },
  ],
  links: [],
  hashtags: [],
}

const blogPosts: Post[] = POSTS.map((p) => ({
  id: p.slug,
  title: p.title,
  pinned: true,
  date: p.date,
  slides: [image(p.image, 'Nine portraits of Winston in a three by three grid, each looking a different direction')],
  caption: [{ title: p.title, meta: p.readTime, paragraphs: [p.dek] }],
  links: [{ label: 'Read the post', href: asset(postUrl(p.slug)) }],
  hashtags: [],
}))

/** Pinned posts first, then everything else newest first (stable for ties). */
export const PROFILE_POSTS: Post[] = [
  INTRO,
  ...blogPosts,
  ...[...DATA.experience.map(companyPost), ...DATA.education.map(educationPost), ...DATA.projects.map(projectPost)]
    .map((p, i) => ({ p, i }))
    .sort((a, b) => b.p.sort - a.p.sort || a.i - b.i)
    .map(({ p: { sort: _sort, ...post } }) => post),
]

// ---------------------------------------------------------------- highlights

export type Slide =
  | { kind: 'skills'; skills: string[] }
  | { kind: 'role'; company: Company; role: Role; tint: Tint }
  | { kind: 'education'; education: Education; tint: Tint }
  | { kind: 'project'; project: Project }
  | { kind: 'resume'; preview: string; href: string }

export type HighlightIcon = 'sparkle' | 'briefcase' | 'layers' | 'document'

export interface Highlight {
  id: string
  title: string
  icon: HighlightIcon
  slides: Slide[]
}

const resume = DATA.social.find((s) => s.name === 'Resume')!

export const HIGHLIGHTS: Highlight[] = [
  { id: 'skills', title: 'Skills', icon: 'sparkle', slides: [{ kind: 'skills', skills: DATA.skills }] },
  {
    id: 'experience',
    title: 'Experience',
    icon: 'briefcase',
    slides: [
      ...DATA.experience.flatMap((company) =>
        company.roles.map((role): Slide => ({ kind: 'role', company, role, tint: tintFor(company.company) })),
      ),
      ...DATA.education.map((education): Slide => ({ kind: 'education', education, tint: tintFor(education.school) })),
    ],
  },
  { id: 'projects', title: 'Projects', icon: 'layers', slides: DATA.projects.map((project) => ({ kind: 'project', project })) },
  {
    id: 'resume',
    title: 'Resume',
    icon: 'document',
    slides: [{ kind: 'resume', preview: asset('/resume-preview.webp'), href: asset(resume.url) }],
  },
]

function slideText(s: Slide): string {
  switch (s.kind) {
    case 'skills':
      return s.skills.join(' ')
    case 'role':
      return [s.company.company, s.role.title, ...s.role.bullets].join(' ')
    case 'education':
      return [s.education.school, s.education.degree, s.education.description].join(' ')
    case 'project':
      return [s.project.title, s.project.description, ...s.project.technologies].join(' ')
    case 'resume':
      return ''
  }
}

/** Time on screen: long enough to read, never more than 15 s. */
export const slideDuration = (s: Slide) => Math.min(15000, 5000 + slideText(s).length * 25)
