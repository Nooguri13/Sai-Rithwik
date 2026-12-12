import { roleProofs, roles } from '../content'
import { ExternalLink } from './ExternalLink'
import { Icon } from './Icons'

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="timeline">
        {roles.map((role) => (
          <article className="rise" key={`${role.company}-${role.when}`}>
            <div className="when">{role.when}</div>
            <div>
              <h3>{role.title}</h3>
              <p className="company">{role.company}</p>
              <p>{role.body}</p>
              <div className="role-proofs">
                {roleProofs(role).map((proof) => (
                  <ExternalLink className="text-link" href={proof.href} key={proof.href}>
                    {proof.label} <Icon name="arrow-up-right" />
                  </ExternalLink>
                ))}
              </div>
              <div className="tags">
                {role.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
