import { ExternalLink } from './ExternalLink'

export function About() {
  return (
    <section className="about" id="about">
      <div className="section-inner about-grid">
        <div className="about-title">
          <div className="about-portrait-wrap">
            <img
              src="/sai-portrait.jpg"
              alt="Sai Rithwik Nooguri in a navy blazer"
              className="about-portrait"
              width={800}
              height={800}
              loading="lazy"
            />
            <span>HI, I’M SAI.</span>
          </div>
          <p className="eyebrow">03 / THE PERSON BEHIND THE PIPELINES</p>
          <h2>
            Part scientist.
            <br />
            Part builder.
            <br />
            <em>Always curious.</em>
          </h2>
          <div className="location">UNITED STATES</div>
        </div>
        <div className="about-copy">
          <p className="large-copy">
            Hi, I’m Sai. I like the moment when a complicated problem becomes something someone can actually use.
          </p>
          <p>
            My work spans data science, machine learning, and applied AI · from getting messy data into shape to building
            predictive models and exploring LLM-powered tools.
          </p>
          <p>
            I also write about the human side of AI. Because understanding what we can build is only half the question. The
            other half is what it means for people.
          </p>
          <ExternalLink
            className="text-link"
            href="https://unfspinnaker.com/112460/opinions/opinion-ai-is-reshaping-the-job-market-students-need-to-catch-up/"
          >
            Read my perspective on AI & work ↗
          </ExternalLink>
          <div className="education" id="education">
            <div>
              <span className="eyebrow">UNIVERSITY OF NORTH FLORIDA</span>
              <h3>MS in Data Science</h3>
              <ExternalLink
                className="degree-link"
                href="https://www.parchment.com/lp/award/21884989-e73a-43c6-959f-d7d6efd31f06"
              >
                View degree credential ↗
              </ExternalLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
