import { useRef, useState } from 'react'
import { emailAbout, PROFILE, type Post } from '../data/profile'
import { useStoredFlag } from '../hooks/useStoredSet'
import { postHash } from '../hooks/useHashRoute'
import { isExternal } from '../lib/asset'
import { Carousel } from './Carousel'
import { GazeFace } from './GazeFace'
import { Icons } from './Icons'
import styles from './Posts.module.css'

export const LIKES_KEY = 'aboutme:likes'
const SAVES_KEY = 'aboutme:saves'

interface PostCardProps {
  post: Post
  /** `modal`: media beside the details (desktop). `feed`: stacked (phones). */
  variant: 'modal' | 'feed'
  onToast: (message: string) => void
}

export function PostCard({ post, variant, onToast }: PostCardProps) {
  const [liked, setLiked] = useStoredFlag(LIKES_KEY, post.id)
  const [saved, setSaved] = useStoredFlag(SAVES_KEY, post.id)
  const [burst, setBurst] = useState(0)
  const lastTap = useRef(0)

  const likeFromMedia = () => {
    setLiked(true)
    setBurst((b) => b + 1)
  }

  const share = async () => {
    const url = new URL(postHash(post.id), location.href).href
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      onToast('Link copied to clipboard.')
    } catch {
      // Share sheet dismissed or clipboard blocked: nothing to report.
    }
  }

  const header = (
    <header className={styles.cardHeader}>
      <GazeFace name={PROFILE.name} size={32} reach={6} decorative />
      <div>
        <p className={styles.cardHandle}>{PROFILE.handle}</p>
        {post.location && <p className={styles.cardLocation}>{post.location}</p>}
      </div>
    </header>
  )

  return (
    <article className={`${styles.card} ${variant === 'modal' ? styles.cardModal : styles.cardFeed}`} aria-label={post.title}>
      {header}
      <div
        className={styles.media}
        onDoubleClick={likeFromMedia}
        onPointerUp={(e) => {
          // Touch double-tap; the mouse already gets dblclick.
          if (e.pointerType === 'mouse') return
          const now = e.timeStamp
          if (now - lastTap.current < 300) likeFromMedia()
          lastTap.current = now
        }}
      >
        <Carousel slides={post.slides} label={post.title} />
        {burst > 0 && (
          <span key={burst} className={styles.burst} aria-hidden="true">
            <Icons.heartFill width={96} height={96} />
          </span>
        )}
      </div>
      <div className={styles.details}>
        <div className={styles.caption}>
          {post.caption.map((s, i) => (
            <div key={i} className={styles.section}>
              {i === 0 && <span className={styles.cardHandle}>{PROFILE.handle} </span>}
              {s.title && <strong className={styles.capTitle}>{s.title}</strong>}
              {s.meta && <span className={styles.capMeta}>{s.meta}</span>}
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.bullets && s.bullets.length > 0 && (
                <ul>
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          {post.links.length > 0 && (
            <ul className={styles.links}>
              {post.links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} {...(isExternal(l.href) ? { target: '_blank', rel: 'noreferrer' } : {})}>
                    <Icons.link width={14} height={14} /> {l.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          {post.hashtags.length > 0 && <p className={styles.hashtags}>{post.hashtags.join(' ')}</p>}
        </div>
        <div className={styles.actions}>
          <button
            type="button"
            className={`icon-btn ${liked ? styles.liked : ''}`}
            aria-pressed={liked}
            aria-label="Like"
            onClick={() => setLiked(!liked)}
          >
            {liked ? <Icons.heartFill width={24} height={24} /> : <Icons.heart width={24} height={24} />}
          </button>
          <a className="icon-btn" href={emailAbout(`Re: ${post.title}`)} aria-label="Comment by email">
            <Icons.comment width={24} height={24} />
          </a>
          <button type="button" className="icon-btn" aria-label="Share" onClick={share}>
            <Icons.share width={24} height={24} />
          </button>
          <button
            type="button"
            className={`icon-btn ${styles.save}`}
            aria-pressed={saved}
            aria-label="Save"
            onClick={() => setSaved(!saved)}
          >
            {saved ? <Icons.bookmarkFill width={24} height={24} /> : <Icons.bookmark width={24} height={24} />}
          </button>
        </div>
        <p className={styles.likes}>{liked ? 'Liked by you' : 'Be the first to like this'}</p>
        {post.date && <p className={styles.date}>{post.date}</p>}
      </div>
    </article>
  )
}
