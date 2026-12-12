import { honors, publications } from '../content'
import { ExternalLink } from './ExternalLink'

export function Publications() {
  return (
    <section className="section writing-spotlight" id="writing">
      <div className="section-heading">
        <p className="eyebrow">PUBLICATIONS & RESEARCH</p>
        <h2>
          Papers, a book,
          <br />
          <span>and public writing.</span>
        </h2>
        <p>Each card links to the source that documents it.</p>
      </div>
      <div className="pub-grid">
        {publications.map((item) => (
          <article className="pub-card" key={item.id}>
            <p className="eyebrow">{item.kind}</p>
            <h3>{item.title}</h3>
            {item.venue && <p className="pub-venue">{item.venue}</p>}
            <p>{item.summary}</p>
            <div className="proof-links">
              {item.links.map((link) => (
                <ExternalLink key={link.href} href={link.href}>
                  {link.label} ↗
                </ExternalLink>
              ))}
            </div>
          </article>
        ))}
      </div>
      <div className="honors" id="honors">
        <p className="eyebrow">HONORS & COMMUNITY</p>
        <div className="pub-grid">
          {honors.map((item) => (
            <article className="pub-card" key={item.href}>
              <p className="eyebrow">{item.when}</p>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <div className="proof-links">
                <ExternalLink href={item.href}>{item.label} ↗</ExternalLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
