import { BottomBar, Footer, TopBar } from '../components/Chrome'
import { GazeFace } from '../components/GazeFace'
import { Icons } from '../components/Icons'
import { PROFILE } from '../data/profile'
import { asset } from '../lib/asset'
import { POSTS, postUrl, type PostMeta } from './posts'
import { BuildingAPortfolio } from './posts/BuildingAPortfolio'
import styles from './Blog.module.css'

const CONTENT: Record<string, () => JSX.Element> = {
  'building-a-portfolio-that-looks-back': BuildingAPortfolio,
}

function Author({ meta }: { meta: string }) {
  return (
    <div className={styles.author}>
      <GazeFace name={PROFILE.name} size={32} reach={6} decorative />
      <div>
        <p className={styles.handle}>{PROFILE.handle}</p>
        <p className={styles.authorMeta}>{meta}</p>
      </div>
    </div>
  )
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <TopBar searchHome={asset('/')} />
      <main className="page">{children}</main>
      <BottomBar active="Blog" />
    </>
  )
}

export function BlogIndex() {
  return (
    <Shell>
      <section className={styles.feed} aria-labelledby="blog-title">
        <h1 id="blog-title" className={styles.feedTitle}>
          Things I’ve written.
        </h1>
        <ul className={styles.list}>
          {POSTS.map((post) => (
            <li key={post.slug}>
              <article className={styles.postCard}>
                <Author meta={`${post.date} · ${post.readTime}`} />
                <a className={styles.cardMedia} href={asset(postUrl(post.slug))} tabIndex={-1} aria-hidden="true">
                  <img src={asset(post.image)} alt="" loading="lazy" />
                </a>
                <div className={styles.cardBody}>
                  <h2 className={styles.cardTitle}>
                    <a href={asset(postUrl(post.slug))}>{post.title}</a>
                  </h2>
                  <p className={styles.cardDek}>{post.dek}</p>
                  <a className={styles.readMore} href={asset(postUrl(post.slug))} aria-hidden="true" tabIndex={-1}>
                    Read the post
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </section>
      <Footer />
    </Shell>
  )
}

export function BlogPost({ post }: { post: PostMeta }) {
  const Content = CONTENT[post.slug]
  return (
    <Shell>
      <header className={`${styles.col} ${styles.hero}`}>
        <a className={styles.back} href={asset('/blog/')}>
          <Icons.chevronLeft width={16} height={16} strokeWidth={2.4} /> All posts
        </a>
        <Author meta={`${post.date} · ${post.readTime}`} />
        <p className={styles.eyebrow}>Engineering &amp; Design</p>
        <h1 className={styles.title}>{post.title}</h1>
        <p className={styles.dek}>{post.dek}</p>
        <p className={styles.byline}>
          By <strong>{PROFILE.name}</strong>, USC Computer Science ’24
        </p>
      </header>
      <article className={`${styles.col} ${styles.article}`}>
        <Content />
      </article>
      <Footer />
    </Shell>
  )
}

export function BlogApp({ page }: { page: string }) {
  const post = POSTS.find((p) => p.slug === page)
  return post ? <BlogPost post={post} /> : <BlogIndex />
}
