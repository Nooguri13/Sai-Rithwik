import { publications } from '../content'
import { ExternalLink } from './ExternalLink'

export function Publications() {
  return (
    <section className="section writing-spotlight" id="writing">
      <div className="section-heading">
        <p className="eyebrow">WRITING & RESEARCH</p>
        <h2>
          Published thinking.
          <br />
          <span>Open to read.</span>
        </h2>
      </div>
      <div className="pub-grid">
        {publications.map((item) => (
          <article className="pub-card" key={item.id}>
            <p className="eyebrow">{item.kind}</p>
            <h3>{item.title}</h3>
            <p>{item.summary}</p>
            <details>
              <summary>
                Preview <span className="plus">+</span>
              </summary>
              <div className="detail-body">
                <p>{item.summary}</p>
                <ExternalLink href={item.href}>{item.label} ↗</ExternalLink>
                {'code' in item && item.code && (
                  <ExternalLink href={item.code}>View the code ↗</ExternalLink>
                )}
              </div>
            </details>
          </article>
        ))}
      </div>
    </section>
  )
}
