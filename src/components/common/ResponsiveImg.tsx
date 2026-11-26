import type { ImgHTMLAttributes } from 'react'
import manifest from '../../data/responsiveImages.json'

type Entry = { width: number; height: number; widths: number[] }
const IMAGES = manifest as Record<string, Entry>

const variant = (src: string, w: number, ext: string) => src.replace(/\.[a-z0-9]+$/i, `-${w}.${ext}`)
const srcSet = (src: string, e: Entry, ext: string) => e.widths.map(w => `${variant(src, w, ext)} ${w}w`).join(', ')

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'fetchPriority'> & {
  src: string
  sizes: string
  /** Above-the-fold (LCP) image: download it first. */
  priority?: boolean
}

/**
 * <img> that serves AVIF/WebP at the right width when the image has been run through
 * scripts/optimize-images.py (listed in data/responsiveImages.json); otherwise a plain <img>.
 * Intrinsic width/height are set so the browser reserves space before the file arrives.
 */
export default function ResponsiveImg({ src, sizes, priority, ...rest }: Props) {
  // React 18 only knows the lowercase attribute.
  const img = priority ? { ...rest, fetchpriority: 'high' } as typeof rest : rest
  const e = IMAGES[src]
  if (!e) return <img src={src} decoding="async" {...img} />
  return (
    <picture>
      <source type="image/avif" srcSet={srcSet(src, e, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(src, e, 'webp')} sizes={sizes} />
      <img src={src} width={e.width} height={e.height} decoding="async" {...img} />
    </picture>
  )
}
