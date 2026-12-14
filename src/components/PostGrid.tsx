import type { Post } from '../data/profile'
import { postHash } from '../hooks/useHashRoute'
import { Icons } from './Icons'
import { PostMedia } from './PostMedia'
import styles from './Posts.module.css'

export function PostGrid({ posts, label }: { posts: Post[]; label: string }) {
  return (
    <ul id="profile-grid" className={styles.grid} aria-label={label}>
      {posts.map((p) => (
        <li key={p.id}>
          <a className={styles.tile} href={postHash(p.id)} aria-label={p.title}>
            <PostMedia media={p.slides[0]} tile />
            <span className={styles.badges} aria-hidden="true">
              {p.pinned && <Icons.pushpin width={18} height={18} />}
              {p.slides.length > 1 && <Icons.stack width={18} height={18} />}
            </span>
            <span className={styles.hover} aria-hidden="true">
              <strong>{p.title}</strong>
              {p.date && <span>{p.date}</span>}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
