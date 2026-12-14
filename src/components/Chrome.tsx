import { useEffect, useState } from 'react'
import { DATA } from '../data/resume'
import { asset, isExternal } from '../lib/asset'
import { socialIcon } from './Icons'
import { Search } from './Search'
import styles from './Chrome.module.css'

export function Wordmark({ className }: { className?: string }) {
  return <span className={`${styles.wordmark}${className ? ' ' + className : ''}`}>About Me</span>
}

/** `searchHome` is '' on the profile and the profile's URL elsewhere, so results find their way back. */
export function TopBar({ searchHome = '' }: { searchHome?: string }) {
  return (
    <header className={styles.top}>
      <div className={styles.topInner}>
        <a className={styles.home} href={asset('/')} aria-label="About Me, back to the profile">
          <Wordmark />
        </a>
        <Search home={searchHome} />
      </div>
    </header>
  )
}

/** The five quick links, fixed to the bottom of every page on every screen size. */
export function BottomBar({ active }: { active?: string }) {
  return (
    <nav className={styles.bottom} aria-label="Quick links">
      <ul>
        {DATA.social.map((s) => {
          const Icon = socialIcon[s.name as keyof typeof socialIcon]
          const url = asset(s.url)
          return (
            <li key={s.name}>
              <a
                href={url}
                aria-label={s.label}
                aria-current={active === s.name ? 'page' : undefined}
                data-tip={s.label}
                {...(isExternal(url) ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon width={24} height={24} strokeWidth={active === s.name ? 2.6 : 1.9} />
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      © {new Date().getFullYear()} {DATA.name}. Built with React, TypeScript & Vite.
    </footer>
  )
}

/** One-line status message (link copied). Always mounted so screen readers hear it. */
export function Toast({ message, onDone }: { message: string | null; onDone: () => void }) {
  const [shown, setShown] = useState<string | null>(null)

  useEffect(() => {
    if (!message) return
    setShown(message)
    const t = setTimeout(() => {
      setShown(null)
      onDone()
    }, 3200)
    return () => clearTimeout(t)
  }, [message, onDone])

  return (
    <div className={styles.toastRegion} role="status" aria-live="polite">
      {shown && <div className={styles.toast}>{shown}</div>}
    </div>
  )
}
