import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { emailAbout, HIGHLIGHTS, PROFILE, slideDuration, type Highlight } from '../data/profile'
import { useDialog } from '../hooks/useDialog'
import { useStoredFlag } from '../hooks/useStoredSet'
import { Wordmark } from './Chrome'
import { GazeFace } from './GazeFace'
import { Icons } from './Icons'
import { SlideView } from './slides/SlideView'
import styles from './StoryViewer.module.css'

interface StoryViewerProps {
  id: string
  onClose: () => void
  /** Move to another highlight without adding a history entry. */
  onNavigate: (id: string) => void
}

export function StoryViewer({ id, onClose, onNavigate }: StoryViewerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useDialog(ref, onClose)
  const at = Math.max(0, HIGHLIGHTS.findIndex((h) => h.id === id))
  const highlight = HIGHLIGHTS[at]
  const prev = HIGHLIGHTS[at - 1]
  const next = HIGHLIGHTS[at + 1]

  return (
    <dialog ref={ref} className={styles.viewer} aria-label={`${highlight.title} highlight`}>
      <Wordmark className={styles.mark} />
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <Icons.close width={28} height={28} />
      </button>
      <Story
        key={highlight.id}
        highlight={highlight}
        onClose={onClose}
        onPrevHighlight={prev ? () => onNavigate(prev.id) : undefined}
        onNextHighlight={next ? () => onNavigate(next.id) : onClose}
      />
    </dialog>
  )
}

interface StoryProps {
  highlight: Highlight
  onClose: () => void
  onPrevHighlight?: () => void
  onNextHighlight: () => void
}

function Story({ highlight, onClose, onPrevHighlight, onNextHighlight }: StoryProps) {
  const [index, setIndex] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [held, setHeld] = useState(false)
  const [hidden, setHidden] = useState(() => document.visibilityState === 'hidden')
  const [onLink, setOnLink] = useState(false)
  const [liked, setLiked] = useStoredFlag('aboutme:story-likes', highlight.id)
  const press = useRef<{ x: number; y: number; timer: number; held: boolean } | null>(null)
  const paused = userPaused || held || hidden || onLink
  const slides = highlight.slides

  const goNext = useCallback(() => {
    if (index < slides.length - 1) setIndex(index + 1)
    else onNextHighlight()
  }, [index, slides.length, onNextHighlight])

  const goPrev = useCallback(() => {
    if (index > 0) setIndex(index - 1)
    else onPrevHighlight?.()
  }, [index, onPrevHighlight])

  useEffect(() => {
    const onVisibility = () => setHidden(document.visibilityState === 'hidden')
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') goNext()
      else if (e.key === 'ArrowLeft') goPrev()
      else if (e.key === ' ' && !(e.target as Element).closest?.('a, button')) {
        e.preventDefault()
        setUserPaused((p) => !p)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [goNext, goPrev])

  const isControl = (e: ReactPointerEvent) => !!(e.target as Element).closest('a, button, [data-interactive]')

  const onPointerDown = (e: ReactPointerEvent) => {
    if (isControl(e)) return
    const timer = window.setTimeout(() => {
      if (press.current) press.current.held = true
      setHeld(true)
    }, 200)
    press.current = { x: e.clientX, y: e.clientY, timer, held: false }
  }

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const p = press.current
    press.current = null
    if (!p) return
    clearTimeout(p.timer)
    setHeld(false)
    if (e.clientY - p.y > 80) return onClose() // swipe down
    if (p.held || Math.abs(e.clientX - p.x) > 30) return
    const rect = e.currentTarget.getBoundingClientRect()
    if (e.clientX - rect.left < rect.width / 3) goPrev()
    else goNext()
  }

  const onPointerCancel = () => {
    if (press.current) clearTimeout(press.current.timer)
    press.current = null
    setHeld(false)
  }

  const slide = slides[index]

  return (
    <>
      <button
        type="button"
        className={`${styles.step} ${styles.stepLeft}`}
        aria-label="Previous"
        onClick={goPrev}
        disabled={index === 0 && !onPrevHighlight}
      >
        <Icons.chevronLeft width={18} height={18} strokeWidth={2.6} />
      </button>
      <div className={styles.card}>
        <div className={styles.bars} aria-hidden="true">
          {slides.map((s, i) => (
            <span key={i} className={styles.bar}>
              {i < index && <span className={styles.fillDone} />}
              {i === index && (
                <span
                  key={`${highlight.id}-${i}`}
                  className={styles.fill}
                  data-testid="story-progress"
                  style={{ animationDuration: `${slideDuration(s)}ms`, animationPlayState: paused ? 'paused' : 'running' }}
                  onAnimationEnd={goNext}
                />
              )}
            </span>
          ))}
        </div>
        <header className={styles.header}>
          <GazeFace name={PROFILE.name} size={32} reach={6} decorative />
          <span className={styles.handle}>{PROFILE.handle}</span>
          <span className={styles.title}>{highlight.title}</span>
          <span className={styles.count}>
            {index + 1}/{slides.length}
          </span>
          <button
            type="button"
            className={styles.pause}
            aria-label={userPaused ? 'Play' : 'Pause'}
            aria-pressed={userPaused}
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? <Icons.play width={18} height={18} /> : <Icons.pause width={18} height={18} />}
          </button>
        </header>
        <div
          className={styles.stage}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onPointerOver={(e) => setOnLink(!!(e.target as Element).closest('a, [data-interactive]'))}
          onPointerLeave={() => setOnLink(false)}
          onFocus={(e) => setOnLink(!!e.target.closest('a'))}
          onBlur={() => setOnLink(false)}
          onContextMenu={(e) => e.preventDefault()}
        >
          <div className={styles.slide} aria-live="polite" aria-label={`${highlight.title}, ${index + 1} of ${slides.length}`}>
            <SlideView slide={slide} />
          </div>
        </div>
        <footer className={styles.footer}>
          <a className={styles.reply} href={emailAbout(`Re: your ${highlight.title} highlight`)}>
            Reply to {PROFILE.handle}…
          </a>
          <button
            type="button"
            className={`${styles.like} ${liked ? styles.liked : ''}`}
            aria-label="Like"
            aria-pressed={liked}
            onClick={() => setLiked(!liked)}
          >
            {liked ? <Icons.heartFill width={26} height={26} /> : <Icons.heart width={26} height={26} />}
          </button>
        </footer>
      </div>
      <button type="button" className={`${styles.step} ${styles.stepRight}`} aria-label="Next" onClick={goNext}>
        <Icons.chevronRight width={18} height={18} strokeWidth={2.6} />
      </button>
    </>
  )
}
