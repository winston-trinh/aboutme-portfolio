# About Me — an Instagram-style portfolio

A second take on winstontrinh.com, built in its own repo so the two can be compared side by side. It has the same content and the same face that follows your cursor. On desktop the UI looks like Instagram, and on phones it looks like the Instagram app. The brand name is **About Me**.

All content and assets come from `../winston-trinh.github.io` (the "classic" site), which this project never modifies.

## Decisions

| Topic | Decision |
|---|---|
| Name and font | The "About Me" wordmark uses **Grand Hotel** (SIL OFL). It's the closest freely licensed match to Instagram's script logo, and it's self-hosted via `@fontsource/grand-hotel`. UI text uses Instagram's web font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`. No Instagram or Meta names, logos or copied icon SVGs. |
| Login | The visitor is treated as already logged in. There's no Log in or Sign up button anywhere. |
| Public account | The account is public: highlights and posts show the moment the page loads. (It began as a private account with an auto-approved **Request**, but visitors might not know to tap it.) **Follow** switches straight to **Following ⌄**. |
| Phones | Instagram app layout: top bar, compact header, highlights you can swipe, icon-only tabs, fixed bottom bar. |
| Quick links | A fixed bottom bar on every screen size, with Send email, GitHub, LinkedIn, Resume and Blog. |
| Post grid | Everything is a post, newest first: 12 tiles in a 3 × 4 grid. |
| Highlights | Skills, Experience, Projects, Resume. The Skills highlight uses the classic site's draggable skill cloud, and the story pauses while you use it. |
| Search | The classic site's search, ported with its tests: same index, results, autocomplete, typo fixes and easter egg. It sits in the top bar, and results open the matching bio, highlight or post. |
| Note | The "Move your cursor" note has a close button on hover and stays closed for the rest of the session. |
| Blog | Ported and restyled, with the post rewritten to describe this site. |
| Theme | Follows the OS light/dark setting and switches live (`prefers-color-scheme`). No toggle. |
| Images | Copied from classic, not regenerated. The one new image is a preview of the résumé's first page, made from the existing PDF. |
| Stack | Same as classic: React 18, TypeScript, Vite 5 multi-page build, CSS Modules, Vitest with Testing Library, and GitHub Pages deploys via Actions. |

## Layout

### Desktop (≥ 768 px)

```
┌──────────────────────────────────────────────────────────────────┐
│ About Me                                                         │ top bar, sticky
├──────────────────────────────────────────────────────────────────┤
│   ( Move your cursor. I’ll keep an eye on it. )                  │ note bubble
│   ╭────────╮   winstontrinh   [ Follow ]   [ Message ]           │
│   │  face  │   12 posts   121 followers   180 following          │
│   │ 150 px │   Winston Trinh                                     │
│   ╰────────╯   AI Engineer @ AT&T | USC ’24 … more               │
│                ⌖ Seattle, WA                                     │
│                                                                  │
│   (Skills)  (Experience)  (Projects)  (Resume)                   │
│   ─────────────── ▦ POSTS ──────── ⊡ TAGGED ──────────────────   │
│   ┌────────┐┌────────┐┌────────┐                                 │
│   │ pinned ││ pinned ││ AT&T ⧉ │   3 columns · 3:4 · 4 px gaps   │
│   └────────┘└────────┘└────────┘                                 │
│   © 2026 Winston Trinh. Built with React, TypeScript & Vite.     │
├──────────────────────────────────────────────────────────────────┤
│          ✉           GH           in           ▤           ✎     │ bottom bar, fixed
└──────────────────────────────────────────────────────────────────┘
```

- The content column is at most 935 px wide and centered. The avatar is 150 px and the highlight circles are 77 px. Tabs are 12 px uppercase labels with icons, and the active tab has a top border. The top bar is 60 px tall.
- The bottom bar's icons sit in a centered group about 600 px wide, so they don't drift to the screen edges. Each shows a tooltip label on hover or focus.

### Phone (< 768 px)

```
┌──────────────────────────────┐
│ About Me                     │ top bar, 44 px
├──────────────────────────────┤
│ (face)  Winston Trinh        │ avatar 86 px
│          12    121     180   │
│        posts followers follow│
│ AI Engineer @ AT&T | USC ’24 │
│ … more                       │
│ ⌖ Seattle, WA                │
│ [   Follow    ][  Message  ] │ full-width buttons
│ (○)  (○)  (○)  (○)  →        │ highlights scroll sideways
│ ──────▦────────⊡──────────── │ icon tabs, underline
│ ┌──┐┌──┐┌──┐                 │ 2 px gaps
├──────────────────────────────┤
│  ✉    GH    in    ▤    ✎     │ 50 px + safe area
└──────────────────────────────┘
```

## Content map

| Classic site | About Me |
|---|---|
| Name and hero portrait | Display name and the gaze-tracking profile picture |
| Hero hint "Move your cursor. I’ll keep an eye on it." | Note bubble above the profile picture. On touch screens it reads "Tap anywhere. I’ll keep an eye on it." |
| Hero "Hi, I’m Winston." with the description, and the contact line "Say hello! Always happy to talk shop, trade ideas, or hear what you’re building." | Caption of the pinned intro post, which opens to a large gaze face |
| About summary and location | The bio's "… more" text and a location line |
| Skills (24) | Skills highlight |
| Experience (4 organizations, 5 roles) | Experience highlight, plus posts. AT&T is one post with 2 slides. |
| Education (USC) | Last slide of the Experience highlight, plus a post |
| Projects (5) | Projects highlight, plus posts |
| Résumé PDF | Resume highlight, plus the bottom-bar link |
| Contact links and "Get in touch" | Bottom bar, plus the **Message** button (email) |
| Blog index and post | Ported blog pages, plus a pinned blog post |
| Footer, meta tags, favicon, og-image | Same files, with the page title "Winston Trinh (@winstontrinh) • About Me" |

## Profile header

- **Profile picture:** the classic `GazeFace` (121 frames, nearest-cell lookup, throttled to `requestAnimationFrame`, centered under reduced motion). Every avatar of Winston is a `GazeFace`: the profile header, post headers, story header and blog byline. They all follow the pointer, or taps on touch screens.
- **Top row:** username `winstontrinh`, the **Follow** button (then **Following ⌄**), and **Message**, which opens the prefilled email link from `DATA.social`.
- **Stats:** posts is the real post count (12). Followers and following are placeholders in `profile.ts` (121 / 180). Followers goes up by 1 while the visitor is following.
- **Bio, collapsed:** `AI Engineer @ AT&T | USC ’24`, followed by a gray "… more". Expanding it adds:

  > I was born and raised in Portland, OR. I graduated with a B.S. in Computer Science from the University of Southern California.
  > I’m a Sr. Specialist Member of Technical Staff at AT&T, where I started through the Technology Development Program. I love using technology to build creative solutions that make a real difference, whether automating tedious workflows for my team or teaching new tools. Outside of work, you’ll find me playing basketball, hiking, or trying new food spots.

  This text is rendered from `DATA.summary` with its markdown links stripped, keeping the line break. A test pins the exact wording.
- **Location line:** a pin icon and "Seattle, WA", linking to Google Maps.

## Follow button

```
Follow ──tap──▶ Following ⌄ ──Unfollow──▶ Follow
```

- Everything is visible whether or not the visitor follows. Following only adds 1 to the follower count.
- **Saved state:** stored in `localStorage` (inside try/catch), so return visits stay followed.

## Highlights and the story viewer

| Highlight | Slides |
|---|---|
| Skills | 1 slide: all 24 skills as sticker chips |
| Experience | 6 slides: one per role (logo, organization, title, location, dates, bullets), then USC education |
| Projects | 5 slides: screenshot, title, dates, description, tech chips, and link stickers for Website or Source |
| Resume | 1 slide: the résumé page preview, with a link sticker that opens the PDF in a new tab |

- **Covers:** simple line icons on neutral circles, with Instagram's thin gray highlight ring.
- **Viewer:**
  - Always dark, whatever the theme.
  - Desktop: a centered 9:16 card with arrows on either side, a close button, and the wordmark in the top-left corner.
  - Phones: full screen (`100dvh`, respecting safe areas).
- **Header and footer:** the header has progress segments, the avatar, the username, the highlight title and a pause/play button. The footer has a "Reply to winstontrinh…" pill, which opens an email with the subject "Re: <highlight>", and a like heart.
- **Timing:**
  - Each progress segment is a CSS `scaleX` animation, and its `animationend` event advances to the next slide.
  - Pausing sets `animation-play-state: paused`. That covers the pause button, press-and-hold, Space, a hidden browser tab, and hovering or focusing a link sticker.
  - Each slide lasts 5 s plus about 25 ms per character, up to 15 s.
- **Navigation:**
  - Tap the left third to go back and the right two-thirds to go forward, or use ← and →. After the last slide, it moves on to the next highlight.
  - Close with Esc, the × button, a swipe down, or the browser's Back button.

## Posts

**Tabs:** POSTS shows all 12 posts. TAGGED shows the 5 organization posts.

**Order:** pinned posts first, then the rest newest first by start date. The date parser accepts both "Dec 2024" and "December 2024".

1. (pinned) Intro: "Hi, I’m Winston."
2. (pinned) Blog: "Building a portfolio that looks back at you" (Oct 2026)
3. AT&T, 2 slides: Sr. Specialist Member of Technical Staff, then TDP Network Engineer (Oct 2026)
4. Bubble Social (Mar 2025)
5. UCLA Schedule Checker (Feb 2025)
6. USC, B.S. Computer Science (Dec 2024)
7. USC Price, Research Assistant (Jul 2024)
8. JoesTable (Nov 2023)
9. Traveling Trojan (Oct 2023)
10. Cache Simulator (Oct 2023)
11. USC Viterbi, Teaching Assistant (Jun 2022)
12. NIH NIDDK, Research Intern (May 2019)

**Tiles:**
- 3:4 tiles, Instagram's current grid shape. One CSS variable, `--tile-ratio`, switches back to classic squares.
- Pinned posts and multi-slide posts get corner badges.
- On desktop, hovering a tile shows its title and date. There are no made-up like counts.

**Media:**
- **Intro:** the center gaze frame in the grid. Opening the post shows a large live `GazeFace`, like the classic hero.
- **Project screenshots and the blog image:** these are landscape or square, so they're shown whole on top of a blurred copy of the same image.
- **Organizations:** cards built in CSS. Each has a tinted background (AT&T blue, USC cardinal, Price black and gold, NIH blue, all set in `profile.ts`), the logo in a white circle, and the organization, role and dates as text.

**Opening a post:**
- On desktop, a `<dialog>` modal opens with the media on the left and the header, caption, actions and date on the right. ← and → move between posts.
- On phones, a "Posts" feed opens at the tapped post and keeps scrolling through the rest.
- Both use the same `PostCard` component.

**Captions:** the description or bullets, links, the technologies as hashtags, and the dates. Roles also show their location in the post header. Hashtags drop spaces and punctuation, and `+` becomes `p`, so the technologies read `#AWSLambda #PLSQL #Cpp`.

**Actions:**
- **Like:** the heart button, or a double-click or double-tap on the media, which plays a heart burst. The line under it changes from "Be the first to like this" to "Liked by you".
- **Comment:** opens an email with the subject "Re: <post>". There's no comment box.
- **Share:** uses the Web Share API. Where that isn't available, it copies the link and shows a toast.
- **Save:** the bookmark toggles on and off.
- Likes and saves are remembered in `localStorage`.

**URLs:** posts open at `#p/<id>` and highlights at `#s/<highlight>`. Each overlay adds a history entry, so the browser's Back button closes it. Shared links open their post or highlight on arrival.

## Blog

- **Pages:** the same multi-page setup as classic: `blog/index.html`, `blog/building-a-portfolio-that-looks-back/index.html` and `src/blog/main.tsx`.
- **Shared chrome:** the same top and bottom bars as the profile, with the Blog icon shown as active.
- **Index page:** one Instagram feed-style card per post, with an avatar header, cover image, title, short description, date and read time, and "Read the post".
- **Post page:**
  - A reading column about 640 px wide.
  - The header is styled like a post header (gaze avatar, `winstontrinh`, date and read time), followed by the title, the short description and the byline.
  - Figures sit in bordered cards with 8 px corners. The three stats become Instagram-style number-and-label blocks.
- **Content:** `BuildingAPortfolio.tsx` is copied word for word, with two changes:
  - The image and the "homepage" link use base-path-aware URLs.
  - `TEST_COUNT` is frozen at 44 because the post describes the classic site. Classic's "quotes the real number of tests" test is not ported.
- **Diagrams:** Mermaid stays lazy-loaded. Its theme follows `prefers-color-scheme`, so `useMediaQuery` replaces `useResolvedTheme`.

## Visual system

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#ffffff` | `#000000` |
| `--elevated` (menus, modal panel) | `#ffffff` | `#262626` |
| `--text` | `#000000` | `#f5f5f5` |
| `--text-2` | `#737373` | `#a8a8a8` |
| `--separator` | `#dbdbdb` | `#262626` |
| `--link` | `#00376b` | `#e0f1ff` |
| `--button-primary` | `#0095f6`, hover `#1877f2` | same |
| `--button-secondary` | `#efefef` | `#363636` |
| `--hover` | `rgba(0,0,0,.05)` | `rgba(255,255,255,.1)` |
| `--like` | `#ff3040` | same |

- **Theme:** light tokens live on `:root`, and dark tokens under `@media (prefers-color-scheme: dark)`. The HTML has `<meta name="color-scheme" content="light dark">` and a `theme-color` for each scheme. There's no `data-theme` attribute and no stored preference.
- **Type and buttons:** text sizes are 12, 14, 16 and 20 px, with semibold (600) for names and buttons. Buttons are 32 px tall with 8 px corners.
- **Breakpoint and icons:** the layout switches at 768 px. New outline icons are drawn in the classic `Icons.tsx` style: grid, tag, heart, comment, share, bookmark, lock, chevrons, pin, multi-slide badge, pause/play, link.

## Carried over from classic

| Classic file | In About Me |
|---|---|
| `src/data/resume.ts` (`DATA`) | Copied word for word and still the single source of truth. `profile.ts` builds the highlights and posts from it, so a résumé edit updates both. |
| `src/lib/gaze.ts` (`pointerToGrid`, `gazeSrc`, `allGazeSrcs`) and `src/gaze/manifest.json` | `gazeSrc` builds paths from `${import.meta.env.BASE_URL}gaze/` |
| `src/hooks/useGaze.ts` | New optional `reach`, defaulting to about 2.5 × the avatar's size. Without it, a 150 px avatar would hit its extreme frames 150 px from its center. |
| `src/components/GazeFace.tsx` | Size and `reach` props. Frame preloading runs once per page, so several avatars share one preload. |
| `src/hooks/useMediaQuery.ts` | As is. Also drives the 768 px breakpoint and the Mermaid theme. |
| `src/components/Icons.tsx` (`Icons`, `socialIcon`) | New icons added. `socialIcon` provides the bottom-bar icons. |
| `src/components/Contact.tsx` | Its external-link rule is reused in the bottom bar: links starting with `http`, and `.pdf` files, open in a new tab. Email and Blog stay in the same tab. |
| `src/blog/*` (`BlogApp`, `POSTS`, `postUrl`, `Mermaid`, `loadMermaid`, `BuildingAPortfolio`) | Ported and restyled (see Blog) |
| `src/test/setup.ts` (`setMedia`, the PointerEvent polyfill) | Adds a `<dialog>` shim for jsdom |
| `vite.config.ts`, `tsconfig*.json`, `package.json`, `.gitignore`, `.github/workflows/deploy.yml` | `vite.config.ts` gets `base: '/aboutme-portfolio/'` and keeps its 3 HTML entries. `package.json` adds `@fontsource/grand-hotel`. |
| `public/**` | The 121 gaze frames, project images, logos, résumé PDF, favicon, apple-touch-icon, og-image and `blog/gaze-grid.webp` |
| Tests: `lib/gaze.test.ts`, `lib/gazeImages.test.ts`, `GazeFace.test.tsx`, `data/resume.test.ts`, `linkPreview.test.ts`, `blog/Blog.test.tsx` | Ported, with URLs updated for the base path. The summary-anchor test becomes the exact-bio test, and the test-count test is dropped. |

Every root-relative path in `resume.ts` goes through a new `asset()` helper that adds `BASE_URL`: logos, images, `/resume_winston_trinh.pdf` and `/blog/`.

Not copied: the classic section components (`Hero`, `About`, `Experience`, `Education`, `Projects`, `Contact`, `Section`, `Reveal`, `NavBar`), `useTheme`, `useResolvedTheme`, `useActiveSection`, `useInView`, `lib/inlineMarkdown.tsx`, `scripts/` (frame generation stays in classic) and `references/`.

## New code

- `src/data/profile.ts`: handle, bio, stats, organization tints, and the highlight and post builders.
- `src/lib/asset.ts`; `src/lib/text.ts`, which holds `stripLinks`, `hashtag` and the `monthYear` date parser.
- `src/hooks/`: `useFollow` (the follow toggle), `useHashRoute` (overlays and Back) and `useStoryPlayer`.
- `src/components/`:
  - Page chrome: `TopBar`, `BottomBar`, `Footer`, `Wordmark`.
  - Profile: `ProfileHeader`, `NoteBubble`, `Bio`, `FollowButton`, `Toast`, `Sheet`.
  - Stories: `Highlights`, `StoryViewer`, `slides/`.
  - Posts: `ProfileTabs`, `PostGrid`, `PostCard`, `PostModal`, `PostFeed`, `Carousel`.
- `src/styles/global.css`: the Instagram-style tokens for both themes.
- `public/resume-preview.webp`: made once from the existing PDF.

## Build order

1. **Scaffold:** copy the tooling, data, gaze code and assets, set `base`, and port the gaze and data tests. Everything is green before any UI work.
2. **Page shell and theme:** tokens, font stack, wordmark, top bar, bottom bar, footer.
3. **Profile header:**
   - Gaze avatar with its note bubble, stats, bio "… more", location and Message.
   - The follow button.
4. **Posts:**
   - The `profile.ts` builders, tabs, grid and `PostCard`.
   - The desktop modal, the phone feed and the multi-slide posts.
   - Likes and the `#p/…` URLs.
5. **Highlights:**
   - Covers, the story viewer, the slides, the player and the gestures.
   - Make the résumé preview once: `qlmanage -t -s 1600 -o /tmp public/resume_winston_trinh.pdf && cwebp -q 82 /tmp/resume_winston_trinh.pdf.png -o public/resume-preview.webp`.
6. **Blog port.**
7. **Polish and ship:** an accessibility pass, reduced motion, meta tags, then deploy.

## Tests (Vitest + Testing Library)

- **Ported:** gaze math, every frame exists on disk, `GazeFace` follows the pointer and respects reduced motion, résumé data, link-preview tags, and the blog index, post and diagrams.
- **Bio:** shows the headline, and "more" reveals the exact two paragraphs.
- **Public account:**
  - Highlights and all posts show on load, with no Request, Log in or Sign up.
  - Follow → Following, followers goes up by 1, and it survives a reload. Unfollow keeps everything visible.
- **Highlights:**
  - Exactly Skills, Experience, Projects and Resume, in that order.
  - Slide counts come from the data (Experience = roles + education).
  - `animationend` advances the slide; ←, → and Esc work; pause toggles.
- **Grid:**
  - 12 posts, pinned first, newest first after that. AT&T has 2 slides.
  - A **coverage test** checks that every project, company, school and blog post appears exactly once.
- **Opening a tile:** a modal on desktop and the feed on phones, switched with the `matchMedia` mock. Double-click likes the post.
- **Bottom bar:** exactly 5 links, in order, each with the right `href` and `target`. The email is prefilled, the PDF opens in a new tab, and the blog opens in the same tab.
- **Theme:** `index.html` declares `color-scheme: light dark`, and there's no `data-theme` toggle anywhere.

## Verification

- `npm test` and `npm run build` pass. `npm run preview` serves the site at `http://localhost:4173/aboutme-portfolio/`.
- Check in Chrome at 1440×900, 1024×768 and 390×844, in light and dark mode (DevTools → Rendering → prefers-color-scheme) and with reduced motion on:
  - The face follows the cursor, and taps on touch.
  - The follow button and the bio "… more".
  - Every highlight.
  - Posts and multi-slide posts.
  - Back closes overlays.
  - The blog and its diagrams in both themes.
  - All bottom-bar links.
  - No sideways scrolling at 320 px.
- Compare side by side with winstontrinh.com to confirm nothing is missing.

## Deploy

- Create `winston-trinh/aboutme-portfolio` on GitHub (the `gh` CLI isn't installed). Push `main`, then set Settings → Pages → Source to GitHub Actions.
- Expected URL: `https://winstontrinh.com/aboutme-portfolio/`, because project sites inherit the user site's custom domain. The fallback is `winston-trinh.github.io/aboutme-portfolio/`. If the site later gets its own domain, set `base: '/'` and update `og:url`.

## Open questions (defaults in place)

- The follower and following numbers (placeholders: 121 and 180).
- The handle, `winstontrinh`.
- 3:4 tiles or classic squares.
- The ported blog post mentions the classic site's Apple-style design and phone menu. Keep it word for word, or add a one-line note that it was written about the classic site?
- If you own a Billabong license, switching the wordmark to it is a one-line change.
