import { WEB_PROJECTS } from '../../data/webProjects'
import ResponsiveImg from '../common/ResponsiveImg'
import './webProjects.css'

/**
 * Web showcase: browser-frame screenshot, summary, feature chips.
 * Projects with `page` open their case study on this site; the rest link out to the live site.
 */
export default function WebProjects({ heading = true }: { heading?: boolean }) {
  return (
    <section className="webp" id="web-development">
      {heading && (
        <header className="webp__head">
          <h2>Web Development</h2>
          <p>Websites we have designed, rebuilt and launched, several with our development partner Harry. Open any of them to explore the real thing.</p>
        </header>
      )}
      <div className="webp__grid">
        {WEB_PROJECTS.map((p, i) => {
          const internal = !!p.page
          return (
            <article className="webp__card" key={p.slug}>
              <a
                className="webp__shot"
                href={internal ? p.page : p.url}
                {...(internal ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
                aria-label={(internal ? 'View the ' : 'Visit ') + p.title + (internal ? ' case study' : '')}
              >
                <div className="webp__chrome">
                  <i /><i /><i />
                  <span>{p.url.replace(/^https?:\/\//, '')}</span>
                </div>
                <div className="webp__img"><ResponsiveImg src={p.image} sizes="(max-width: 899px) calc(100vw - 32px), (min-width: 1440px) 680px, 46vw" alt={p.title + (internal ? ' project cover' : ' website')} loading={i < 2 && !heading ? 'eager' : 'lazy'} style={p.imagePosition ? { objectPosition: p.imagePosition } : undefined} /></div>
                <span className="webp__visit">{internal ? 'View project' : 'Visit live site'} <b>↗</b></span>
              </a>
              <div className="webp__meta">
                <div className="webp__title"><h3>{p.title}</h3><span>{p.year}</span></div>
                <p className="webp__kind">{p.client}</p>
                <p className="webp__sum">{p.summary}</p>
                <ul>{p.features.map(f => <li key={f}>{f}</li>)}</ul>
                {p.builtBy && <p className="webp__by">Built by {p.builtBy}</p>}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
