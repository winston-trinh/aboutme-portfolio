import { PROFILE, type Media } from '../data/profile'
import { CENTER, gazeSrc } from '../lib/gaze'
import { GazeFace } from './GazeFace'
import styles from './Posts.module.css'

/** One slide of a post. In the grid (`tile`) the intro face is a still; opened, it follows the pointer. */
export function PostMedia({ media, tile }: { media: Media; tile?: boolean }) {
  switch (media.kind) {
    case 'face':
      return tile ? (
        <img className={styles.cover} src={gazeSrc(CENTER)} alt={`Portrait of ${PROFILE.name}`} loading="lazy" />
      ) : (
        <div className={styles.faceStage}>
          <GazeFace name={PROFILE.name} reach={1.5} className={styles.bigFace} />
        </div>
      )
    case 'image':
      return media.fit === 'cover' ? (
        <img className={styles.cover} src={media.src} alt={media.alt} loading="lazy" />
      ) : (
        <div className={styles.contain}>
          <img className={styles.backdrop} src={media.src} alt="" aria-hidden="true" loading="lazy" />
          <img className={styles.fg} src={media.src} alt={media.alt} width={media.width} height={media.height} loading="lazy" />
        </div>
      )
    case 'org':
      return (
        <div className={styles.org} style={{ background: media.tint.bg, color: media.tint.ink }}>
          <span className={styles.logo}>
            <img src={media.logo} alt="" loading="lazy" />
          </span>
          <span className={styles.orgName}>{media.org}</span>
          <span className={styles.orgTitle}>{media.title}</span>
          <span className={styles.orgDates}>{media.dates}</span>
        </div>
      )
  }
}
