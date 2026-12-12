import {
  credentialCount,
  email,
  phoneDisplay,
  projects,
  publications,
  roles,
  skillGroups,
} from './content'

export function whoami() {
  return 'Sai Rithwik Nooguri — AI engineer and data scientist. MS in Data Science at the University of North Florida. Based in the United States and open to opportunities.'
}

export function experienceBrief() {
  return roles
    .map((role) => `${role.when}: ${role.title} at ${role.company}. ${role.body}`)
    .join('\n')
}

export function projectBrief() {
  return projects.map((project) => `${project.title.replaceAll('\n', ' ')} — ${project.summary}`).join('\n')
}

export function skillBrief() {
  return skillGroups.map((group) => `${group.title}: ${group.body}`).join('\n')
}

export function contactBrief() {
  return `Email ${email}. Phone ${phoneDisplay}. GitHub github.com/Nooguri13. LinkedIn linkedin.com/in/sai-rithwik-nooguri.`
}

export function answerQuestion(query: string) {
  const q = query.toLowerCase()
  if (/contact|email|phone|reach|hire|call/.test(q)) {
    return { title: 'How to contact Sai', body: `${contactBrief()} He is open to AI engineering, data science, analytics, and research roles.` }
  }
  if (/degree|unf|university|master|education|florida/.test(q)) {
    return {
      title: 'Education',
      body: 'MS in Data Science, University of North Florida. He also writes about the human side of AI, including a Spinnaker opinion on AI and the job market.',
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
    return { title: 'Selected work', body: `${projectBrief()}\n\nWriting: ${publications.map((item) => item.title).join('; ')}.` }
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
