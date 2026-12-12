import { roles } from '../content'
import { ExternalLink } from './ExternalLink'

export function Experience() {
  return (
    <section className="section experience" id="experience">
      <div className="section-heading">
        <p className="eyebrow">02 / THE JOURNEY</p>
        <h2>
          Real problems.
          <br />
          <span>Hands-on experience.</span>
        </h2>
      </div>
      <div className="timeline">
        {roles.map((role) => (
          <article className="rise" key={role.company}>
            <div className="when">{role.when}</div>
            <div>
              <h3>{role.title}</h3>
              <p className="company">{role.company}</p>
              <p>{role.body}</p>
              {role.proof && (
                <ExternalLink className="text-link" href={role.proof.href}>
                  {role.proof.label} ↗
                </ExternalLink>
              )}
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
