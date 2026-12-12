import { honors, publications } from '../content'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'

export function Publications() {
  return (
    <section className="section writing-spotlight" id="writing">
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
                  {link.label} <Icon name="arrow-up-right" />
                </ExternalLink>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Honors() {
  return (
    <section className="section honors-block" id="honors">
      <p className="eyebrow">HONORS & COMMUNITY</p>
      <div className="pub-grid">
        {honors.map((item) => (
          <article className="pub-card" key={item.href}>
            <p className="eyebrow">{item.when}</p>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            <div className="proof-links">
              <ExternalLink href={item.href}>
                {item.label} <Icon name="arrow-up-right" />
              </ExternalLink>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
