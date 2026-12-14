import { useCallback, useState } from 'react'
import { BottomBar, Footer, Toast, TopBar } from './components/Chrome'
import { PostGrid } from './components/PostGrid'
import { PostFeed, PostModal } from './components/PostViewer'
import { Highlights, ProfileHeader, ProfileTabs, type Tab } from './components/Profile'
import { StoryViewer } from './components/StoryViewer'
import { PROFILE_POSTS } from './data/profile'
import { useFollow } from './hooks/useFollow'
import { postHash, storyHash, useHashRoute } from './hooks/useHashRoute'
import { useMediaQuery } from './hooks/useMediaQuery'
import styles from './App.module.css'

export default function App() {
  const [toast, setToast] = useState<string | null>(null)
  const clearToast = useCallback(() => setToast(null), [])
  const follow = useFollow()
  const [tab, setTab] = useState<Tab>('posts')
  const { route, replace, close } = useHashRoute()
  const desktop = useMediaQuery('(min-width: 768px)')

  const tabPosts = tab === 'tagged' ? PROFILE_POSTS.filter((p) => p.tagged) : PROFILE_POSTS
  // A shared link may point at a post outside the current tab; step through everything then.
  const viewerPosts = route?.type === 'post' && !tabPosts.some((p) => p.id === route.id) ? PROFILE_POSTS : tabPosts
  const openPost = route?.type === 'post' && PROFILE_POSTS.some((p) => p.id === route.id) ? route.id : null

  return (
    <>
      <TopBar />
      <main className={`page ${styles.profile}`}>
        <ProfileHeader following={follow.following} postCount={PROFILE_POSTS.length} onFollow={follow.follow} onUnfollow={follow.unfollow} />
        <Highlights />
        <ProfileTabs tab={tab} onChange={setTab} />
        <PostGrid posts={tabPosts} label={tab === 'tagged' ? 'Tagged posts' : 'Posts'} />
        <Footer />
      </main>
      <BottomBar />
      <Toast message={toast} onDone={clearToast} />

      {openPost &&
        (desktop ? (
          <PostModal posts={viewerPosts} id={openPost} onClose={close} onNavigate={(id) => replace(postHash(id))} onToast={setToast} />
        ) : (
          <PostFeed posts={viewerPosts} id={openPost} onClose={close} onToast={setToast} />
        ))}
      {route?.type === 'story' && (
        <StoryViewer id={route.id} onClose={close} onNavigate={(id) => replace(storyHash(id))} />
      )}
    </>
  )
}
