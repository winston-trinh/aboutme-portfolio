import type { Slide } from '../../data/profile'
import { asset } from '../../lib/asset'
import { Icons } from '../Icons'
import { Skills } from '../Skills'
import styles from './Slides.module.css'

function LinkSticker({ href, children }: { href: string; children: string }) {
  return (
    <a className={styles.sticker} href={href} target="_blank" rel="noreferrer">
      <Icons.link width={16} height={16} strokeWidth={2.2} /> {children}
    </a>
  )
}

/** One story slide. Stories are always on a dark stage, whatever the page theme. */
export function SlideView({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case 'skills':
      return (
        <div className={`${styles.slide} ${styles.skills}`}>
          <h3 className={styles.label}>Skills</h3>
          <p className={styles.hint}>Drag them around</p>
          {/* Interactive: the story pauses while the pointer is here, and taps don't change slides. */}
          <div className={styles.cloud} data-interactive>
            <Skills skills={slide.skills} />
          </div>
        </div>
      )
    case 'role':
    case 'education': {
      const isRole = slide.kind === 'role'
      const org = isRole ? slide.company.company : slide.education.school
      const href = isRole ? slide.company.href : slide.education.href
      const logo = isRole ? slide.company.logoUrl : slide.education.logoUrl
      return (
        <div className={`${styles.slide} ${styles.org}`} style={{ background: slide.tint.bg }}>
          <span className={styles.logo}>
            <img src={asset(logo)} alt="" />
          </span>
          <LinkSticker href={href}>{org}</LinkSticker>
          <h3 className={styles.title} style={{ color: slide.tint.ink }}>
            {isRole ? slide.role.title : slide.education.degree}
          </h3>
          {isRole ? (
            <>
              <p className={styles.meta}>{slide.role.location}</p>
              <p className={styles.meta}>
                {slide.role.start} – {slide.role.end}
              </p>
              <ul className={styles.bullets}>
                {slide.role.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p className={styles.meta}>Graduated {slide.education.end}</p>
              <p className={styles.body}>{slide.education.description}</p>
            </>
          )}
        </div>
      )
    }
    case 'project': {
      const p = slide.project
      return (
        <div className={`${styles.slide} ${styles.project}`}>
          <img className={styles.shot} src={asset(p.image)} alt={`${p.title} screenshot`} />
          <h3 className={styles.title}>{p.title}</h3>
          <p className={styles.meta}>{p.dates}</p>
          <p className={styles.body}>{p.description}</p>
          <ul className={`${styles.chips} ${styles.small}`}>
            {p.technologies.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          {p.links.map((l) => (
            <LinkSticker key={l.href} href={l.href}>
              {l.type === 'Source' ? 'Source' : new URL(l.href).host}
            </LinkSticker>
          ))}
        </div>
      )
    }
    case 'resume':
      return (
        <div className={`${styles.slide} ${styles.resume}`}>
          <img className={styles.page} src={slide.preview} alt="First page of Winston Trinh’s résumé" />
          <LinkSticker href={slide.href}>Resume</LinkSticker>
        </div>
      )
  }
}
