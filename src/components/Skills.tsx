import { credentialGroups, featuredCredentials, profiles, skillGroups } from '../content'
import { ExternalLink } from './ExternalLink'

function CredentialCard({
  issuer,
  title,
  when,
  href,
  linkLabel,
}: {
  issuer: string
  title: string
  when: string
  href: string
  linkLabel: string
}) {
  return (
    <article className="credential">
      <span className="credential-issuer">{issuer}</span>
      <h4>{title}</h4>
      <p>{when}</p>
      <ExternalLink href={href}>
        {linkLabel} <span aria-hidden="true">↗</span>
      </ExternalLink>
    </article>
  )
}

export function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="section-heading">
        <p className="eyebrow">04 / THE TOOLKIT</p>
        <h2>
          From raw data
          <br />
          <span>to real-world systems.</span>
        </h2>
      </div>
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <div className="rise" key={group.number}>
            <span className="skill-number">{group.number}</span>
            <h3>{group.title}</h3>
            <p>{group.body}</p>
          </div>
        ))}
      </div>
      <div className="certification-section" id="certifications">
        <div className="cert-heading">
          <div>
            <p className="eyebrow">ALWAYS LEARNING</p>
            <h3>Credentials that keep me building.</h3>
          </div>
          <ExternalLink className="text-link" href={profiles.credentials}>
            LinkedIn credentials ↗
          </ExternalLink>
        </div>
        <div className="featured-credentials">
          {featuredCredentials.map((item) => (
            <CredentialCard key={item.title} {...item} />
          ))}
        </div>
        {credentialGroups.map((group) => (
          <details className="credentials" key={group.id}>
            <summary>
              {group.label} <span className="plus">+</span>
            </summary>
            <div className="credential-grid">
              {group.items.map((item) => (
                <CredentialCard key={item.title} {...item} />
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
