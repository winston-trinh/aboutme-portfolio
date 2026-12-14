import { asset } from './asset'
import { buildIndex, search } from './searchIndex'
import { aboutMeHref } from './searchRoutes'

const index = buildIndex()
const first = (q: string) => search(index, q)[0].entries[0]

describe('search destinations on About Me', () => {
  it('sends roles, projects and schools to their posts', () => {
    expect(aboutMeHref(first('TDP Network Engineer'))).toBe('#p/att')
    expect(aboutMeHref(first('joestable'))).toBe('#p/joestable')
    expect(aboutMeHref(first('education'))).toBe('#p/university-of-southern-california')
  })

  it('opens the Skills highlight and the bio', () => {
    expect(aboutMeHref(search(index, 'skills').find((g) => g.section === 'Skills')!.entries[0])).toBe('#s/skills')
    expect(aboutMeHref(first('portland'))).toBe('#about')
  })

  it('keeps links, résumé and blog posts working under the deploy base', () => {
    expect(aboutMeHref(first('resume'))).toBe(asset('/resume_winston_trinh.pdf'))
    expect(aboutMeHref(first('looks back'))).toBe(asset('/blog/building-a-portfolio-that-looks-back/'))
    expect(aboutMeHref(first('linkedin'))).toBe('https://www.linkedin.com/in/winstontrinh/')
  })

  it('points other pages back at the profile', () => {
    expect(aboutMeHref(first('joestable'), '/aboutme-portfolio/')).toBe('/aboutme-portfolio/#p/joestable')
  })

  it('leaves the easter egg without a destination', () => {
    expect(aboutMeHref(first('louise'))).toBeUndefined()
  })
})
