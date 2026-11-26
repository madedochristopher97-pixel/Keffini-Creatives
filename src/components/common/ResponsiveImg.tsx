import type { ImgHTMLAttributes } from 'react'
import { capSizes, responsiveSet } from '../../utils/responsiveImages'

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, 'fetchPriority'> & {
  src: string
  /** Rendered width of the image (CSS media-condition list); lets phones pick a small file. */
  sizes: string
  /** Above-the-fold (LCP) image: download it first. */
  priority?: boolean
}

/**
 * <img> that serves resized WebP (and AVIF when available) copies made by
 * scripts/optimize-images.py; images without copies render as a plain <img>.
 * Intrinsic width/height are set so the browser reserves space before the file arrives.
 */
export default function ResponsiveImg({ src, sizes, priority, ...rest }: Props) {
  // React 18 only knows the lowercase attribute.
  const img = priority ? { ...rest, fetchpriority: 'high' } as typeof rest : rest
  const set = responsiveSet(src)
  if (!set) return <img src={src} decoding="async" {...img} />
  const slot = capSizes(sizes)
  return (
    <picture>
      {set.avif && <source type="image/avif" srcSet={set.avif} sizes={slot} />}
      <source type="image/webp" srcSet={set.webp} sizes={slot} />
      <img src={src} width={set.width} height={set.height} decoding="async" {...img} />
    </picture>
  )
}
