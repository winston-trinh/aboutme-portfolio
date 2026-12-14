import { asset } from '../../lib/asset'
import { Mermaid } from '../Mermaid'
import { TEST_COUNT as N } from '../posts'
import styles from '../Blog.module.css'

const ARCHITECTURE = `flowchart LR
  subgraph prep["The kitchen: done once, ahead of time"]
    photo["Original portrait"] --> ai[("AI face model")]
    ai --> frames["121 gaze photos"]
    content["Resume content file"]
  end
  subgraph browser["The table: your browser"]
    content --> posts["Bio, highlights and posts"]
    frames --> face["Profile picture that watches you"]
    posts --> page["About Me profile"]
    face --> page
  end`

const PIPELINE = `flowchart LR
  push["I publish a change"] --> tests{"Run all ${N} tests"}
  tests -- "All pass" --> build["Build the site"] --> live["Go live"]
  tests -- "Any fail" --> stop["Turned away. Nothing changes"]`

function Figure({ n, caption, children }: { n: number; caption: string; children: React.ReactNode }) {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>{children}</div>
      <figcaption>
        <b>Figure {n}.</b> {caption}
      </figcaption>
    </figure>
  )
}

export function BuildingAPortfolio() {
  return (
    <>
      <p className={styles.lead}>
        Here’s a fun fact about recruiters: they look at a lot of portfolios, and after a while the lists of jobs and
        skills blend together. So when I rebuilt mine this fall, I gave myself one goal. Make people smile in the first
        second, then get out of their way.
      </p>
      <p>
        My answer was a profile picture that watches your cursor. Move your mouse left and I look left. Then, instead of
        inventing a new layout, I borrowed one everyone already knows how to use: an Instagram profile. Here’s how both
        work, and the quieter testing that keeps it all from falling over.
      </p>

      <h2>The whole site in one picture</h2>
      <p>
        Think of a restaurant. The cooking happens in the kitchen before you arrive, and you only get the finished
        plate. The slow work, like creating the photos, happens once on my computer, so your browser just receives
        finished files and the page loads quickly. Every word on the site lives in a single file, and the bio,
        highlights and posts are all built from it, so updating my resume never means rearranging the page.
      </p>
      <Figure n={1} caption="Heavy lifting happens in the kitchen. Your browser only plates the dish.">
        <Mermaid chart={ARCHITECTURE} label="Diagram: the portrait goes through an AI face model once to make 121 gaze photos. In the browser, those photos become the profile picture, and the resume content file becomes the bio, highlights and posts of the About Me profile." />
      </Figure>

      <h2>121 selfies and a flipbook</h2>
      <p>
        Remember flipbooks? The face works the same way. I made 121 photos of myself, each looking a slightly different
        direction, arranged like an 11 by 11 checkerboard. When you move your mouse, the site flips to the photo looking
        closest to your cursor. They load quietly in the background, so they’re ready before you move.
      </p>
      <p>
        A profile picture is much smaller than a hero photo, which caused a funny problem. The face reached the edge of
        its checkerboard when your cursor was just one face-width away, so anywhere else on the screen it stared at the
        far corner. Now it waits until your cursor is two and a half face-widths away, and its eyes follow you smoothly
        across the whole page.
      </p>
      <Figure n={2} caption="Nine of the 121 photos. The one in the middle is the real, unedited me.">
        <img
          className={styles.grid}
          src={asset('/blog/gaze-grid.webp')}
          alt="Nine portraits of Winston in a three by three grid. In each one his eyes and head point toward that position: up-left in the top-left image, straight ahead in the center, down-right in the bottom-right."
          width={768}
          height={768}
          loading="lazy"
        />
      </Figure>

      <h3>Version one: the googly eyes</h3>
      <p>
        My first attempt skipped AI. A program found the colored part of my eyes and slid it a few pixels left or right.
        But I’m smiling in my photo, so there was barely room to move, and real people don’t just move their eyes. Their
        heads turn and their eyebrows rise. The effect was less “friendly engineer” and more “haunted portrait in a
        museum.” So I switched to an AI model that edits faces, turning the head, gaze and expression from one real
        photo. I kept every change small. Push it too far and it stops looking like me.
      </p>

      <h2>A portfolio you already know how to use</h2>
      <p>
        Nobody needs instructions for an Instagram profile. Your eyes go to the picture, then the bio, then the circles,
        then the grid. So that’s where everything lives. The bio is one line, with “more” for the full story. My skills,
        experience, projects and resume are story highlights you tap through. Every job, project and school is a post,
        newest first, and AT&amp;T is one post you swipe through, one slide per role. On a phone, it looks like the app.
      </p>
      <p>
        My first version was a private account. You tapped Request, and a moment later I accepted. I loved the joke, but
        then I pictured a recruiter landing on a lock icon with no idea what to do next. A portfolio that hides itself
        isn’t much of a portfolio. Now the account is public, and everything is there the moment the page loads.
      </p>

      <h3>Search that answers instantly</h3>
      <p>
        Type “education” into the search bar at the top and USC pops up with my degree. Type “experience” and my jobs line
        up newest first. Picking a result opens the matching post or highlight, right where it lives on the profile.
      </p>
      <p>
        Search also tries to finish your thought. Type “exp” and the rest of “experience” appears in light gray, ready
        for Tab, like your phone’s keyboard. It forgives typos, too. Fat fingers usually hit the key next door, so an
        “r” for a “t” counts as half a mistake. Type “educarion” and it asks “Did you mean ‘education’?” with USC already
        showing.
      </p>

      <h3>Skills you can push around</h3>
      <p>
        My skills are scattered loose on their highlight, a little crooked, like stickers on a laptop. Point at them and
        they straighten up, and the ones near your cursor grow while their neighbors lean out of the way, the way icons
        do in the Mac’s Dock. You can pick one up and drag it somewhere else, and the others slide aside to make room.
        The story pauses while you play, so it doesn’t flip to the next slide mid-drag.
      </p>

      <h2>Quality: the part nobody sees</h2>
      <p>This is the part I’m proudest of, and no visitor will ever notice it. That’s kind of the point.</p>

      <h3>{N} tiny robot testers</h3>
      <p>
        Imagine {N} very patient interns whose only job is to use your website and report anything strange. That’s what
        automated tests are, minus the coffee budget. One moves the mouse to the top corner and checks that I look up.
        One makes sure all 121 photos exist. Others check that every post shows up the moment the page loads, play every highlight to the
        end, search “educarion” to make sure USC still shows up, and confirm the email button fills in the subject
        line. All {N} run in seconds whenever I change anything.
      </p>

      <h3>The bugs they caught</h3>
      <p>
        When I went from 49 photos to 121, three testers raised their hands. They had the old number memorized. Instead
        of teaching them the new one, I taught them to look it up where the website does, so they’ll keep up on their
        own. Another tester noticed that closing a story didn’t always return you to the profile. Closing now works like
        your browser’s Back button, so the link in the address bar always matches what’s on screen.
      </p>
      <p>
        A sneakier one: every post gets a short web address made from its name, and the AT&amp;T post’s came out as
        “atandt.” Nothing was broken, but nobody would ever guess it. Now it’s just “att.”
      </p>

      <h3>Measure twice, generate once</h3>
      <p>
        The AI charges per photo, so I ordered one first and checked that “look up” actually looked up. Then, starting
        the full batch, the program said “72 to generate.” I expected 121. It turned out it was about to keep 49 photos
        from the googly-eye version because they shared file names, so a third of my face grid would have been the
        haunted portrait. I cleared them out and started fresh.
      </p>

      <h3>When the AI said “slow down”</h3>
      <p>
        The AI service only takes so many requests a minute, like a coffee shop during the morning rush, and 23 photos
        didn’t make it. Luckily, the program remembered what it had finished, so running it again ordered only the
        missing 23.
      </p>

      <h3>The photo frame that came up short</h3>
      <p>
        Every test passed, and the grid still looked wrong. My project screenshots are wide, and the grid’s tiles are
        tall, so each screenshot sits on a soft, blurred copy of itself. In a real browser, that blurred copy stopped a
        little short and left a dark band down one side. A one-line style rule elsewhere on the site was quietly
        shrinking it. No robot would have flagged it. A person looking at the page spotted it in a second.
      </p>

      <h3>A bouncer at the door</h3>
      <p>
        All of this only helps if it runs every time, including when I forget. So every update has to pass all {N} tests
        before it reaches the live site. One failure, and the bouncer turns it away.
      </p>
      <Figure n={3} caption="The bouncer. Updates go live automatically, but only if every test passes.">
        <Mermaid chart={PIPELINE} label={`Diagram: a published change runs all ${N} tests. If all pass, the site is built and goes live. If any fail, nothing changes.`} />
      </Figure>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.num}>{N}</span>
          <span className={styles.label}>tests, run on every change in seconds</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.num}>121</span>
          <span className={styles.label}>photos behind one small profile picture</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.num}>2.6 MB → 20 KB</span>
          <span className={styles.label}>for the USC logo after I shrank the images</span>
        </div>
      </div>

      <h2>What I learned</h2>

      <h3>Build the simple version, even if it’s wrong</h3>
      <p>
        The googly eyes went straight into the trash, and I’m glad I built them. Watching them fail showed me what
        “realistic” needed, so I knew exactly what to ask the AI for.
      </p>

      <h3>Borrow what people already know</h3>
      <p>
        I didn’t have to teach anyone where my projects are. Everyone knows to tap a circle or a square. The fastest
        way to make something feel easy is to make it feel familiar.
      </p>

      <h3>When a number looks off, stop</h3>
      <p>
        “72 to generate” was one short line, easy to ignore. Most bugs don’t arrive with alarms. They show up as
        something slightly odd that nobody questions. Now when a number surprises me, I find out why first.
      </p>

      <h3>Keep every fact in one place</h3>
      <p>
        If a fact lives in two places, one will eventually be wrong. When I added my promotion at AT&amp;T, I changed one
        file, and the post, the Experience highlight and the search results all updated to match.
      </p>

      <h3>Robots check, humans notice</h3>
      <p>
        Automated tests are wonderful, and I’d never ship without them. But the dark band on the grid reminded me that
        someone still has to actually look at the thing. I check the real page on a real screen size, in both color
        modes, before I call anything done.
      </p>

      <h3>Small details are most of the work</h3>
      <p>
        My first photo crop removed my chin. My first USC logo weighed 2.6 MB. The note above my profile picture first
        had no way to close it. None of it was hard. It just needed someone to care.
      </p>

      <p>
        Want to see it in person? Head back to the <a href={asset('/')}>profile</a> and wave your mouse
        around. I’ll be watching. In the friendly way.
      </p>
    </>
  )
}
