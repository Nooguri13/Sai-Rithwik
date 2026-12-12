import {
  credentialCount,
  degree,
  email,
  enquiryForm,
  honors,
  phoneDisplay,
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
      return `${role.when}: ${role.title} at ${role.company}. ${role.body}${links ? ` ${links}` : ''}`
    })
    .join('\n')
}

export function dssgBrief() {
  const role = roles.find((item) => item.company.includes('FL-DSSG'))
  if (!role) return ''
  const links = roleProofs(role)
    .map((item) => `${item.label}: ${item.href}`)
    .join(' ')
  return `${role.when}: ${role.title} at ${role.company}. ${role.body} ${links}`
}

export function projectBrief() {
  return projects.map((project) => `${project.title.replaceAll('\n', ' ')} — ${project.summary}`).join('\n')
}

export function skillBrief() {
  return skillGroups.map((group) => `${group.title}: ${group.body}`).join('\n')
}

export function contactBrief() {
  return `Email ${email}. Phone ${phoneDisplay}. Enquiry form ${enquiryForm}. GitHub github.com/Nooguri13. LinkedIn linkedin.com/in/sai-rithwik-nooguri.`
}

export function answerQuestion(query: string) {
  const q = query.toLowerCase()
  if (/\b(contact|email|phone|reach|hire|call|enquiry|inquiry)\b/.test(q)) {
    return { title: 'How to contact Sai', body: `${contactBrief()} He is open to AI engineering, data science, analytics, and research roles.` }
  }
  if (/dssg|umapathy|37120|social good|osemn|mysidewalk|midsized/.test(q)) {
    return { title: 'Florida Data Science for Social Good', body: dssgBrief() }
  }
  if (/honor|hiac|rims|fellow|community/.test(q)) {
    return { title: 'Honors and community', body: honorsBrief() }
  }
  if (/paper|doi|ijsret|journal|publication/.test(q)) {
    return { title: 'Published papers', body: papersBrief() }
  }
  if (/book|zenodo|kindle|hardcover|practitioner/.test(q)) {
    return { title: 'Book', body: bookBrief() }
  }
  if (/degree|unf|university|master|education|diploma|florida/.test(q)) {
    return {
      title: 'Education',
      body: `${degree.title}, ${degree.school}. ${degree.href} He also wrote a UNF Spinnaker op-ed on AI and the job market.\n\n${dssgBrief()}`,
    }
  }
  if (/cert|credential|anthropic|aws|databricks|mongodb|citi/.test(q)) {
    return {
      title: 'Certifications',
      body: `Sai lists ${credentialCount} credentials, including Anthropic Claude 101 and Claude Code 101, MongoDB RAG and database administration, AWS Educate Generative AI, Databricks AI Agent Fundamentals, Microsoft Learn MCP, and CITI research-ethics courses.`,
    }
  }
  if (/experience|job|intern|journey|gkb|kundan|jacksonville/.test(q)) {
    return { title: 'Experience', body: experienceBrief() }
  }
  if (/skill|stack|python|tool|pytorch|sql/.test(q)) {
    return { title: 'Core tech stack', body: skillBrief() }
  }
  if (/availab|open to|hiring|opportunit/.test(q)) {
    return {
      title: 'Availability',
      body: 'Sai is open to opportunities in AI engineering, data science, analytics, and research. He is based in the United States.',
    }
  }
  if (/project|rag|fraud|housing|atlas|portfolio|work/.test(q)) {
    return { title: 'Selected work', body: `${projectBrief()}\n\n${papersBrief()}` }
  }
  const tokens = q.split(/[^a-z0-9+#.]+/).filter((token) => token.length > 2)
  const haystack = `${projectBrief()}\n${experienceBrief()}\n${skillBrief()}\n${contactBrief()}`
  const hits = tokens.filter((token) => haystack.toLowerCase().includes(token))
  if (hits.length) {
    return {
      title: 'From the portfolio',
      body: `Closest match for “${query.trim()}”.\n\n${projectBrief().split('\n').slice(0, 3).join('\n')}\n\n${contactBrief()}`,
    }
  }
  return {
    title: 'Ask about Sai',
    body: `${whoami()}\n\nTry a starter question about projects, experience, the tech stack, or how to get in touch.`,
  }
}
