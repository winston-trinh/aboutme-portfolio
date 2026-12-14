import { useEffect, useRef } from 'react'
import { useGaze } from '../hooks/useGaze'
import { allGazeSrcs, gazeSrc } from '../lib/gaze'
import styles from './GazeFace.module.css'

let preloaded: HTMLImageElement[] | null = null

/** Warm the cache once per page so every direction swaps instantly, however many faces are on screen. */
function preloadFrames() {
  if (preloaded) return
  preloaded = allGazeSrcs().map((src) => {
    const img = new Image()
    img.decoding = 'async'
    img.src = src
    return img
  })
}

interface GazeFaceProps {
  name: string
  /** Rendered diameter in px; omit to fill the parent. */
  size?: number
  /** Pointer distance, in face-widths, at which the eyes reach the edge of the grid. */
  reach?: number
  className?: string
  /** Decorative copies (small avatars) hide from screen readers. */
  decorative?: boolean
}

export function GazeFace({ name, size, reach = 1, className, decorative }: GazeFaceProps) {
  const ref = useRef<HTMLDivElement>(null)
  const gaze = useGaze(ref, reach)

  useEffect(preloadFrames, [])

  return (
    <div
      ref={ref}
      className={`${styles.face}${className ? ' ' + className : ''}`}
      style={size ? { width: size, height: size } : undefined}
    >
      <img
        src={gazeSrc(gaze)}
        alt={decorative ? '' : `Portrait of ${name}, eyes following your pointer`}
        width={640}
        height={640}
        draggable={false}
        data-gaze={`${gaze.px},${gaze.py}`}
      />
    </div>
  )
}
