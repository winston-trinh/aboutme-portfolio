import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { allGazeSrcs } from './gaze'

it('has a generated image on disk for every gaze cell', () => {
  const base = import.meta.env.BASE_URL
  const missing = allGazeSrcs().filter((src) => !existsSync(resolve(process.cwd(), 'public', src.slice(base.length))))
  expect(missing).toEqual([])
})
