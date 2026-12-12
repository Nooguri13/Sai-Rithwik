import { Impact } from './Work'
import { ContactBanner } from './Contact'
import { Icon } from './Icons'
import { RouteLink, type Route } from '../router'

const cards: { to: Route; kicker: string; title: string; body: string; lead?: boolean }[] = [
  {
    to: 'projects',
    kicker: '01 / PROJECTS',
    title: 'Projects',
    body: 'Case studies, public repositories, and the live US county atlas.',
    lead: true,
  },
  {
    to: 'research',
    kicker: '02 / RESEARCH',
    title: 'Research & Book',
    body: 'A practitioner’s book, two IJSRET papers, and public writing.',
  },
  {
    to: 'experience',
    kicker: '03 / EXPERIENCE',
    title: 'Experience & FL-DSSG',
    body: 'ISO 37120 benchmarking with Dr. Karthikeyan Umapathy, UNF research, and the toolkit behind it.',
  },
  {
    to: 'lab',
    kicker: '04 / LAB',
    title: 'Interactive ML Lab',
    body: 'Vector vs. vectorless RAG, and a fraud-detection threshold sandbox.',
  },
  {
    to: 'contact',
    kicker: '05 / CONTACT',
    title: 'Contact',
    body: 'Enquiry form, email, phone, and a note to Sai.',
  },
]

export function Home() {
  return (
    <>
      <section className="highlights" id="highlights">
        <Impact part="numbers" />
        <div className="section directory">
          <div className="section-heading">
            <p className="eyebrow">AT A GLANCE</p>
            <h2>
              Pick a door.
              <br />
              <span>Go straight there.</span>
            </h2>
            <p>Each part of the portfolio has its own page, so the front door stays short.</p>
          </div>
          <div className="directory-grid">
            {cards.map((card) => (
              <RouteLink key={card.to} to={card.to} className={card.lead ? 'directory-card lead' : 'directory-card'}>
                <span className="eyebrow">{card.kicker}</span>
                <span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </span>
                <span className="icon-label directory-open">
                  Open
                  <Icon name="arrow-right" />
                </span>
              </RouteLink>
            ))}
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  )
}
