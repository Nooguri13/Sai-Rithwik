import {
  credentialCount,
  degree,
  email,
  enquiryForm,
  honors,
  phoneDisplay,
  profiles,
  projects,
  publications,
  roleProofs,
  roles,
  skillGroups,
} from './content'

export function whoami() {
  return `Sai Rithwik Nooguri — AI engineer and data scientist. ${degree.title}, ${degree.school}. Based in the United States and open to opportunities.`
}

export function papersBrief() {
  return publications
    .map((item) => `${item.kind}: ${item.title}. ${item.venue ?? ''} ${item.summary} Sources: ${item.links.map((link) => link.href).join(' ')}`)
    .join('\n')
}

export function bookBrief() {
  const book = publications.find((item) => item.id === 'book')
  return book ? `${book.title}. ${book.venue ?? ''} ${book.summary} ${book.links.map((link) => `${link.label}: ${link.href}`).join(' ')}` : ''
}

export function honorsBrief() {
  return honors.map((item) => `${item.when}: ${item.title}. ${item.body} ${item.href}`).join('\n')
}

export function experienceBrief() {
  return roles
    .map((role) => {
      const links = roleProofs(role)
        .map((item) => `${item.label}: ${item.href}`)
        .join(' ')
      return `${role.when.replaceAll('\n', ' ')}: ${role.title} at ${role.company}. ${role.body}${links ? ` ${links}` : ''}`
    })
    .join('\n')
}

export function dssgBrief() {
  const role = roles.find((item) => item.company.includes('FL-DSSG'))
  if (!role) return ''
  const links = roleProofs(role)
    .map((item) => `${item.label}: ${item.href}`)
    .join(' ')
  return `${role.when.replaceAll('\n', ' ')}: ${role.title} at ${role.company}. ${role.body} ${links}`
}

export function projectBrief() {
  return projects.map((project) => `${project.title.replaceAll('\n', ' ')} — ${project.summary}`).join('\n')
}

export function skillBrief() {
  return skillGroups.map((group) => `${group.title}: ${group.body}`).join('\n')
}

export function contactBrief() {
  return `Email ${email}. Phone ${phoneDisplay}. Enquiry form ${enquiryForm}. GitHub ${profiles.github}. LinkedIn https://www.linkedin.com/in/sai-rithwik-nooguri.`
}

/** Compact source of truth for the in-browser model. Every link here is already on the site. */
export function verifiedFactSheet() {
  const spinnaker = publications.find((item) => item.id === 'spinnaker')
  return [
    whoami(),
    'University and civic work are in Jacksonville, Florida. Sai is based in the United States.',
    `Education: ${degree.title}, ${degree.school}. Diploma note: ${degree.href}`,
    spinnaker ? `UNF Spinnaker op-ed: ${spinnaker.title}. ${spinnaker.links.map((link) => link.href).join(' ')}` : '',
    `The only enquiry URL: ${enquiryForm}`,
    contactBrief(),
    'Experience:',
    experienceBrief(),
    'Honors:',
    honorsBrief(),
    'Publications, book, and writing:',
    papersBrief(),
    'Projects:',
    projectBrief(),
    'Skills:',
    skillBrief(),
    `Credential count on the portfolio: ${credentialCount}. Named examples include Anthropic Claude 101, Anthropic Claude Code 101, MongoDB RAG and database administration, AWS Educate Generative AI, Databricks AI Agent Fundamentals, Microsoft Learn MCP, and CITI research-ethics courses.`,
  ]
    .filter(Boolean)
    .join('\n')
}

const leads: Record<string, string> = {
  'How to contact Sai': 'The useful version is short: here is how to actually reach Sai.',
  'Florida Data Science for Social Good': 'This one has names attached: FL-DSSG, Dr. Karthikeyan Umapathy, and the City of Jacksonville.',
  'Honors and community': 'Public honors only, each with the link that announced it.',
  'Published papers': 'The publication record, with the DOI and the page it lives on.',
  Book: 'The book is a real object: an ISBN, a Zenodo PDF, and both Amazon editions.',
  Education: 'The degree is the UNF master’s in data science, with the Jacksonville research beside it.',
  Certifications: 'A long shelf. These are the credentials the portfolio names outright.',
  Experience: 'The timeline, in the roles Sai actually held.',
  'Core tech stack': 'Same three groups as the skills section, said a little more plainly.',
  Availability: 'He is open to the work named here, from the United States.',
  'Selected work': 'A walk through the projects, then the papers that sit behind the research.',
  'From the portfolio': 'The closest match on the site, kept inside what is actually published there.',
  'Ask about Sai': 'A true introduction, plus a few doors you can open next.',
}

function reply(title: string, body: string) {
  const lead = leads[title]
  return { title, body: lead ? `${lead}\n\n${body}` : body }
}

export function answerQuestion(query: string) {
  const q = query.toLowerCase()
  const spinnaker = publications.find((item) => item.id === 'spinnaker')
  const spinnakerNote = spinnaker?.links[0]?.href
    ? `He also wrote a UNF Spinnaker op-ed on AI and the job market: ${spinnaker.links[0].href}`
    : 'He also wrote a UNF Spinnaker op-ed on AI and the job market.'
  if (/\b(contact|email|phone|reach|hire|call|enquiry|inquiry)\b/.test(q)) {
    return reply('How to contact Sai', `${contactBrief()} He is open to AI engineering, data science, analytics, and research roles.`)
  }
  if (/dssg|umapathy|37120|social good|osemn|mysidewalk|midsized/.test(q)) {
    return reply('Florida Data Science for Social Good', dssgBrief())
  }
  if (/honor|hiac|rims|fellow|community/.test(q)) {
    return reply('Honors and community', honorsBrief())
  }
  if (/paper|doi|ijsret|journal|publication/.test(q)) {
    const papers = publications.filter((item) => item.kind === 'Paper')
    const lines = papers.map((item) => {
      const doi = item.links.find((link) => link.href.includes('doi.org'))
      return `${item.title}. ${item.venue ?? ''}${doi ? ` ${doi.href}` : ''}`
    })
    const oped = spinnaker?.links[0]?.href ? `${spinnaker.title}: ${spinnaker.links[0].href}` : ''
    return reply('Published papers', [...lines, oped].filter(Boolean).join('\n\n'))
  }
  if (/book|zenodo|kindle|hardcover|practitioner/.test(q)) {
    return reply('Book', bookBrief())
  }
  if (/degree|unf|university|master|education|diploma|florida/.test(q)) {
    return reply('Education', `${degree.title}, ${degree.school}. ${degree.href} ${spinnakerNote}\n\n${dssgBrief()}`)
  }
  if (/cert|credential|anthropic|aws|databricks|mongodb|citi/.test(q)) {
    return reply(
      'Certifications',
      `Sai lists ${credentialCount} credentials, including Anthropic Claude 101 and Claude Code 101, MongoDB RAG and database administration, AWS Educate Generative AI, Databricks AI Agent Fundamentals, Microsoft Learn MCP, and CITI research-ethics courses.`,
    )
  }
  if (/experience|job|intern|journey|gkb|kundan|jacksonville/.test(q)) {
    return reply('Experience', experienceBrief())
  }
  if (/skill|stack|python|tool|pytorch|sql/.test(q)) {
    return reply('Core tech stack', skillBrief())
  }
  if (/availab|open to|hiring|opportunit/.test(q)) {
    return reply('Availability', 'Sai is open to opportunities in AI engineering, data science, analytics, and research. He is based in the United States.')
  }
  if (/project|rag|fraud|housing|atlas|portfolio|work/.test(q)) {
    return reply('Selected work', projectBrief())
  }
  const tokens = q.split(/[^a-z0-9+#.]+/).filter((token) => token.length > 2)
  const haystack = `${projectBrief()}\n${experienceBrief()}\n${skillBrief()}\n${contactBrief()}`
  const hits = tokens.filter((token) => haystack.toLowerCase().includes(token))
  if (hits.length) {
    return reply('From the portfolio', `Closest match for “${query.trim()}”.\n\n${projectBrief().split('\n').slice(0, 3).join('\n')}\n\n${contactBrief()}`)
  }
  return reply('Ask about Sai', `${whoami()}\n\nTry a starter question about projects, experience, the tech stack, or how to get in touch.`)
}
