import { useEffect, useRef } from 'react'
import type { Post } from '../data/profile'
import { useDialog } from '../hooks/useDialog'
import { Icons } from './Icons'
import { PostCard } from './PostCard'
import styles from './Posts.module.css'

interface ViewerProps {
  posts: Post[]
  id: string
  onClose: () => void
  onToast: (message: string) => void
}

/** Desktop: one post at a time, media beside details, arrows to step through the grid. */
export function PostModal({ posts, id, onClose, onNavigate, onToast }: ViewerProps & { onNavigate: (id: string) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useDialog(ref, onClose)
  const i = Math.max(0, posts.findIndex((p) => p.id === id))
  const prev = posts[i - 1]
  const next = posts[i + 1]

  return (
    <dialog
      ref={ref}
      className={styles.modal}
      aria-label={posts[i].title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' && prev) onNavigate(prev.id)
        if (e.key === 'ArrowRight' && next) onNavigate(next.id)
      }}
    >
      <button type="button" className={styles.close} aria-label="Close" onClick={onClose}>
        <Icons.close width={28} height={28} />
      </button>
      {prev && (
        <button type="button" className={`${styles.step} ${styles.stepLeft}`} aria-label="Previous post" onClick={() => onNavigate(prev.id)}>
          <Icons.chevronLeft width={18} height={18} strokeWidth={2.6} />
        </button>
      )}
      <PostCard key={posts[i].id} post={posts[i]} variant="modal" onToast={onToast} />
      {next && (
        <button type="button" className={`${styles.step} ${styles.stepRight}`} aria-label="Next post" onClick={() => onNavigate(next.id)}>
          <Icons.chevronRight width={18} height={18} strokeWidth={2.6} />
        </button>
      )}
    </dialog>
  )
}

/** Phones: the app's "Posts" feed, starting at the tapped post and scrolling through the rest. */
export function PostFeed({ posts, id, onClose, onToast }: ViewerProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useDialog(ref, onClose)

  useEffect(() => {
    ref.current?.querySelector(`[data-post="${id}"]`)?.scrollIntoView({ block: 'start' })
  }, [id])

  return (
    <dialog ref={ref} className={styles.feed} aria-label="Posts">
      <header className={styles.feedBar}>
        <button type="button" className="icon-btn" aria-label="Back" onClick={onClose}>
          <Icons.chevronLeft width={26} height={26} />
        </button>
        <h2>Posts</h2>
      </header>
      {posts.map((p) => (
        <div key={p.id} data-post={p.id} className={styles.feedItem}>
          <PostCard post={p} variant="feed" onToast={onToast} />
        </div>
      ))}
    </dialog>
  )
}
