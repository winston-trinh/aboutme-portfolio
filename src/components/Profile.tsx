import { useState } from 'react'
import { HIGHLIGHTS, MESSAGE_URL, PROFILE, type HighlightIcon } from '../data/profile'
import { storyHash } from '../hooks/useHashRoute'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { GazeFace } from './GazeFace'
import { Icons } from './Icons'
import { Sheet } from './Sheet'
import styles from './Profile.module.css'

const fmt = new Intl.NumberFormat('en-US')

interface ProfileHeaderProps {
  following: boolean
  postCount: number
  onFollow: () => void
  onUnfollow: () => void
}

export function ProfileHeader({ following, postCount, onFollow, onUnfollow }: ProfileHeaderProps) {
  const followers = PROFILE.followers + (following ? 1 : 0)
  const stats = [
    { n: postCount, label: postCount === 1 ? 'post' : 'posts' },
    { n: followers, label: 'followers' },
    { n: PROFILE.following, label: 'following' },
  ]
  return (
    <header id="about" className={styles.header}>
      <div className={styles.avatar}>
        <NoteBubble />
        <GazeFace name={PROFILE.name} reach={2.5} className={styles.face} />
      </div>
      <h1 className={styles.handle}>{PROFILE.handle}</h1>
      <div className={styles.actions}>
        <FollowButton following={following} onFollow={onFollow} onUnfollow={onUnfollow} />
        <a className="btn btn-secondary" href={MESSAGE_URL}>
          Message
        </a>
      </div>
      <ul className={styles.stats}>
        {stats.map((s) => (
          <li key={s.label}>
            <span className={styles.num}>{fmt.format(s.n)}</span> {s.label}
          </li>
        ))}
      </ul>
      <p className={styles.name}>{PROFILE.name}</p>
      <div className={styles.bio}>
        <Bio />
        <a className={styles.location} href={PROFILE.locationLink} target="_blank" rel="noreferrer">
          <Icons.pin width={14} height={14} /> {PROFILE.location}
        </a>
      </div>
    </header>
  )
}

export const NOTE_KEY = 'aboutme:note-closed'

function noteClosed(): boolean {
  try {
    return sessionStorage.getItem(NOTE_KEY) === '1'
  } catch {
    return false
  }
}

/**
 * Instagram Note: the classic site's "move your cursor" hint, floating above the profile picture.
 * Closing it hides it for the rest of the session.
 */
function NoteBubble() {
  const canHover = useMediaQuery('(hover: hover)')
  const [closed, setClosed] = useState(noteClosed)
  if (closed) return null
  const close = () => {
    try {
      sessionStorage.setItem(NOTE_KEY, '1')
    } catch {
      // Not remembered; it still closes for now.
    }
    setClosed(true)
  }
  return (
    <div className={styles.note}>
      <p>{canHover ? 'Move your cursor.' : 'Tap anywhere.'} I’ll keep an eye on it.</p>
      <button type="button" className={styles.noteClose} aria-label="Close note" onClick={close}>
        <Icons.close width={10} height={10} strokeWidth={2.6} />
      </button>
    </div>
  )
}

export function Bio() {
  const [open, setOpen] = useState(false)
  return (
    <p className={styles.bioText}>
      {PROFILE.headline}
      {open ? (
        <span>
          {PROFILE.more.map((p) => (
            <span key={p}>
              {'\n'}
              {p}
            </span>
          ))}
        </span>
      ) : (
        <>
          {' '}
          <button type="button" className={styles.more} aria-expanded={false} onClick={() => setOpen(true)}>
            … more
          </button>
        </>
      )}
    </p>
  )
}

function FollowButton({ following, onFollow, onUnfollow }: { following: boolean; onFollow: () => void; onUnfollow: () => void }) {
  const [menu, setMenu] = useState(false)
  if (!following) {
    return (
      <button type="button" className="btn btn-primary" onClick={onFollow}>
        Follow
      </button>
    )
  }
  return (
    <>
      <button type="button" className="btn btn-secondary" aria-haspopup="dialog" onClick={() => setMenu(true)}>
        Following <Icons.chevronDown width={16} height={16} />
      </button>
      {menu && (
        <Sheet
          label={`Options for ${PROFILE.handle}`}
          onClose={() => setMenu(false)}
          actions={[
            {
              label: 'Unfollow',
              danger: true,
              onSelect: () => {
                setMenu(false)
                onUnfollow()
              },
            },
          ]}
        />
      )}
    </>
  )
}

const COVER_ICON: Record<HighlightIcon, (p: { width: number; height: number }) => JSX.Element> = {
  sparkle: Icons.sparkle,
  briefcase: Icons.briefcase,
  layers: Icons.layers,
  document: Icons.document,
}

export function Highlights() {
  return (
    <ul className={styles.highlights} aria-label="Highlights">
      {HIGHLIGHTS.map((h) => {
        const Icon = COVER_ICON[h.icon]
        return (
          <li key={h.id}>
            <a href={storyHash(h.id)} aria-label={`Open ${h.title} highlight`}>
              <span className={styles.ring}>
                <span className={styles.cover}>
                  <Icon width={30} height={30} />
                </span>
              </span>
              <span className={styles.hlTitle}>{h.title}</span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}

export type Tab = 'posts' | 'tagged'

export function ProfileTabs({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  const tabs = [
    { id: 'posts' as const, label: 'Posts', Icon: Icons.grid },
    { id: 'tagged' as const, label: 'Tagged', Icon: Icons.tag },
  ]
  return (
    <div className={styles.tabs} role="tablist" aria-label="Profile sections">
      {tabs.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          role="tab"
          aria-selected={tab === id}
          aria-controls="profile-grid"
          className={styles.tab}
          onClick={() => onChange(id)}
        >
          <Icon width={14} height={14} strokeWidth={2.2} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}
