import { useEffect, useRef, useState } from 'react'
import ResponsiveImg from '../common/ResponsiveImg'
import './beforeAfter.css'

export interface BeforeAfterProps {
  /** Full-page screenshot of the old site (tall image; auto-scrolls inside a small browser frame). */
  before: string
  /** Screen recording of the new site (landscape). */
  after: string
  /** Optional smaller copy of `after` for phones (frame is ~360px wide there). */
  afterSmall?: string
  /** Frame shown before the recording plays. */
  poster: string
  /** Live site URL, shown in the browser bar. */
  url: string
  /** Name used in alt text. */
  name: string
}

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

function Chrome({ url, old }: { url: string; old?: boolean }) {
  return (
    <div className="ba__chrome">
      <i /><i /><i />
      <span className={old ? 'is-old' : undefined}>{host(url)}</span>
    </div>
  )
}

/** Plays only while on screen; starts paused for reduced motion; pause button for everyone. */
function Recording({ src, small, poster, name }: { src: string; small?: string; poster: string; name: string }) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const userPaused = useRef(false)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { userPaused.current = true; return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !userPaused.current) v.play().catch(() => {})
      else if (!e.isIntersecting) v.pause()
    }, { threshold: 0.35 })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const v = ref.current
    if (!v) return
    if (v.paused) { userPaused.current = false; v.play().catch(() => {}) }
    else { userPaused.current = true; v.pause() }
  }

  return (
    <div className="ba__screen">
      <video
        ref={ref}
        src={small ? undefined : src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`Screen recording of the new ${name} homepage`}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        {/* Full size first so browsers that ignore `media` take it; phones skip to the small copy. */}
        {small && <source src={src} type="video/mp4" media="(min-width: 900px)" />}
        {small && <source src={small} type="video/mp4" />}
      </video>
      <button type="button" className="ba__play" onClick={toggle} aria-label={playing ? 'Pause recording' : 'Play recording'}>
        {playing ? <span className="ba__pause" /> : <span className="ba__tri" />}
      </button>
    </div>
  )
}

/** Website redesign presentation: small auto-scrolling "Before" frame, large landscape "After" recording. */
export default function BeforeAfter({ before, after, afterSmall, poster, url, name }: BeforeAfterProps) {
  return (
    <div className="ba">
      <figure className="ba__frame ba__frame--before">
        <figcaption className="ba__label">Before</figcaption>
        <div className="ba__window">
          <Chrome url={url} old />
          <div className="ba__screen ba__screen--before">
            <ResponsiveImg src={before} sizes="(max-width: 899px) 70vw, 420px" alt={`The old ${name} homepage`} loading="lazy" />
          </div>
        </div>
      </figure>
      <span className="ba__arrow" aria-hidden="true">→</span>
      <figure className="ba__frame ba__frame--after">
        <figcaption className="ba__label ba__label--after">After</figcaption>
        <div className="ba__window">
          <Chrome url={url} />
          <Recording src={after} small={afterSmall} poster={poster} name={name} />
        </div>
      </figure>
    </div>
  )
}
