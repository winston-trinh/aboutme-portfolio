import { useRef, useState } from 'react'
import type { Media } from '../data/profile'
import { Icons } from './Icons'
import { PostMedia } from './PostMedia'
import styles from './Posts.module.css'

/** Multi-slide post: native scroll-snap for swiping, arrows for the mouse, dots for position. */
export function Carousel({ slides, label }: { slides: Media[]; label: string }) {
  const track = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)

  if (slides.length === 1) return <PostMedia media={slides[0]} />

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' })
    setIndex(i)
  }

  return (
    <div className={styles.carousel} role="group" aria-roledescription="carousel" aria-label={label}>
      <div
        ref={track}
        className={styles.track}
        onScroll={(e) => {
          const el = e.currentTarget
          setIndex(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)))
        }}
      >
        {slides.map((m, i) => (
          <div key={i} className={styles.slide} role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${slides.length}`}>
            <PostMedia media={m} />
          </div>
        ))}
      </div>
      {index > 0 && (
        <button type="button" className={`${styles.arrow} ${styles.arrowLeft}`} aria-label="Previous slide" onClick={() => go(index - 1)}>
          <Icons.chevronLeft width={16} height={16} strokeWidth={2.6} />
        </button>
      )}
      {index < slides.length - 1 && (
        <button type="button" className={`${styles.arrow} ${styles.arrowRight}`} aria-label="Next slide" onClick={() => go(index + 1)}>
          <Icons.chevronRight width={16} height={16} strokeWidth={2.6} />
        </button>
      )}
      <div className={styles.dots} aria-hidden="true">
        {slides.map((_, i) => (
          <span key={i} className={i === index ? styles.dotOn : undefined} />
        ))}
      </div>
    </div>
  )
}
