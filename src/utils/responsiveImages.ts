// Lookup for the resized WebP/AVIF copies made by scripts/optimize-images.py.
// Used by ResponsiveImg (our own <img> tags) and the patched StaticImage in _framer-runtime.js.
import manifest from '../data/responsiveImages.json'

/** w/h: original pixel size, s: widths that have a -<w>.webp copy, a: AVIF copies exist too. */
type Entry = { w: number; h: number; s: number[]; a?: number }
const IMAGES = manifest as Record<string, Entry>

const variant = (src: string, w: number, ext: string) => src.replace(/\.[a-z0-9]+$/i, `-${w}.${ext}`)
const strip = (src: string) => src.split(/[?#]/)[0]

function build(src: string, e: Entry, ext: string): string {
  const list = e.s.map(w => `${variant(src, w, ext)} ${w}w`)
  // When the original is already the smallest file at full size, it is the top candidate.
  if (!e.s.includes(Math.min(e.w, 2400)) && e.w > (e.s[e.s.length - 1] ?? 0)) list.push(`${src} ${e.w}w`)
  return list.join(', ')
}

export interface ResponsiveSet { width: number; height: number; webp: string; avif?: string }

/** Responsive srcsets for a local /images/... path, or undefined if it has no resized copies. */
export function responsiveSet(src: string | undefined | null): ResponsiveSet | undefined {
  if (!src || src[0] !== '/') return undefined
  const path = strip(src)
  const e = IMAGES[path]
  if (!e) return undefined
  return { width: e.w, height: e.h, webp: build(path, e, 'webp'), avif: e.a ? build(path, e, 'avif') : undefined }
}

// Phones with 3x screens would otherwise fetch ~1.5x more pixels than anyone can see at that
// size. Scaling the declared slot width by 2/dpr makes the browser choose as if the screen were 2x.
const DPR_FACTOR = typeof window !== 'undefined' && window.devicePixelRatio > 2 ? 2 / window.devicePixelRatio : 1

function splitTopLevel(list: string): string[] {
  const out: string[] = []
  let depth = 0, start = 0
  for (let i = 0; i < list.length; i++) {
    const ch = list[i]
    if (ch === '(') depth++
    else if (ch === ')') depth--
    else if (ch === ',' && depth === 0) { out.push(list.slice(start, i)); start = i + 1 }
  }
  out.push(list.slice(start))
  return out.map(s => s.trim()).filter(Boolean)
}

/** `sizes` for the responsive copies, capped at 2x pixel density. */
export function capSizes(sizes: string | undefined): string {
  const s = sizes || '100vw'
  if (DPR_FACTOR === 1) return s
  return splitTopLevel(s).map(entry => {
    let cond = ''
    let len = entry
    if (entry.startsWith('(')) {
      let depth = 0, i = 0
      for (; i < entry.length; i++) { if (entry[i] === '(') depth++; else if (entry[i] === ')' && --depth === 0) break }
      cond = entry.slice(0, i + 1) + ' '
      len = entry.slice(i + 1).trim()
    }
    return `${cond}calc(${len} * ${DPR_FACTOR.toFixed(3)})`
  }).join(', ')
}

/** URL of the smallest resized copy at least `minWidth` px wide (for spots that take one URL, e.g. a video poster). */
export function sizedCopy(src: string, minWidth: number): string {
  const e = IMAGES[strip(src)]
  const w = e?.s.find(x => x >= minWidth)
  return w ? variant(strip(src), w, 'webp') : src
}
