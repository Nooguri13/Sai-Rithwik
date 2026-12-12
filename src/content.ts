export const email = 'rithwiknuguri13@gmail.com'
export const phoneDisplay = '+1 (904) 535-9707'
export const phoneHref = 'tel:+19045359707'
export const enquiryForm =
  'https://docs.google.com/forms/d/e/1FAIpQLSdruIo21-kkE8lVBKSjlDVCqzbKJZxLT1jkAvKoOAv7ewe7mQ/viewform'

export const profiles = {
  github: 'https://github.com/Nooguri13',
  linkedin: 'https://linkedin.com/in/sai-rithwik-nooguri',
  credentials: 'https://www.linkedin.com/in/sai-rithwik-nooguri/details/certifications/',
} as const

export type Link = {
  href: string
  label: string
}

export type DetailBlock = {
  title?: string
  body: string
  link?: Link
}

export type Project = {
  id: string
  index: string
  kicker: string
  meta: string
  title: string
  summary: string
  visual: 'housing' | 'fraud' | 'churn' | 'rolefit' | 'rag' | 'writing' | 'dssg'
  summaryLabel?: string
  blocks?: DetailBlock[]
  action?: Link
}

export const projects: Project[] = [
  {
    id: 'dssg',
    index: '07',
    kicker: 'FL-DSSG / URBAN ANALYTICS',
    meta: '2025',
    title: 'FL-DSSG: benchmarking\nJacksonville.',
    summary:
      'Built an OSEMN data pipeline pulling public datasets from the U.S. Census Bureau, EPA, BLS APIs, CMS National Provider Index, Feeding America, Zillow, and mySidewalk, powering interactive Tableau dashboards that benchmark Jacksonville against 13 peer U.S. metropolitan areas on ISO 37120 sustainable-city KPIs.',
    visual: 'dssg',
    summaryLabel: 'Explore the project',
    blocks: [
      {
        title: 'The program',
        body: 'Student Researcher (Data Science) with Florida Data Science for Social Good (FL-DSSG) at the University of North Florida, January 2025 – December 2025. Faculty / DSSG Expert: Dr. Karthikeyan Umapathy (Professor of Computing, UNF).',
        link: { href: 'https://dssg.unf.edu/', label: 'FL-DSSG Program' },
      },
      {
        title: 'The project',
        body: 'Comparative Urban Analytics: Application of ISO 37120 for Benchmarking Jacksonville against Major Midsized U.S. Metropolitan Areas (#AI4DSSG-006).',
        link: {
          href: 'https://dssg.unf.edu/CollabProjectRepo.html',
          label: 'FL-DSSG Project Repository',
        },
      },
      {
        title: 'Community partner',
        body: 'City of Jacksonville.',
        link: { href: 'https://www.jacksonville.gov/', label: 'City of Jacksonville' },
      },
    ],
  },
  {
    id: 'housing',
    index: '01',
    kicker: '01 / DATA ENGINEERING',
    meta: '2025',
    title: 'Making housing data\nmake sense.',
    summary:
      'A repeatable pipeline and Tableau dashboards that bring Jacksonville rental affordability into focus.',
    visual: 'housing',
    summaryLabel: 'Explore the project',
    blocks: [
      {
        title: 'The challenge',
        body: 'Bring fragmented rental housing records together into a reliable dataset for affordability research.',
      },
      {
        title: 'My contribution',
        body: 'Playwright and SQL pipeline for Duval County parcels at the JAX Rental Housing Project, with rent and sales analysis across four ZIP codes.',
        link: {
          href: 'https://jaxrentalhousingproject.domains.unf.edu/people/',
          label: 'UNF project people page',
        },
      },
      {
        title: 'The result',
        body: 'Reduced data-preparation time by 20%, giving researchers more time to investigate affordability trends.',
      },
    ],
  },
  {
    id: 'fraud',
    index: '02',
    kicker: '02 / PUBLISHED RESEARCH',
    meta: 'IJSRET',
    title: 'Fraud evolves.\nDetection should, too.',
    visual: 'fraud',
    summary:
      'Uses SMOTE for class imbalance, benchmarks Logistic Regression, Random Forest, XGBoost, MLP, Isolation Forest, and Local Outlier Factor, then frames fraud detection as sequential decision-making with a Deep Q-Learning Network that outperformed standard classifiers on precision, recall, and F1.',
    action: {
      href: 'https://doi.org/10.5281/zenodo.17119185',
      label: 'DOI 10.5281/zenodo.17119185',
    },
  },
  {
    id: 'churn',
    index: '03',
    kicker: '03 / PREDICTIVE ANALYTICS',
    meta: '2023–24',
    title: 'Turning customer signals\ninto smarter decisions.',
    summary:
      'Churn modeling and automated KPI dashboards connecting operational data to retention and sales.',
    visual: 'churn',
    summaryLabel: 'Explore the project',
    blocks: [
      {
        title: 'My contribution',
        body: 'Analyzed CRM data with Python and SQL, built Power BI dashboards with automated refresh, and applied Azure ML regression models to forecast churn.',
      },
      {
        title: 'The result',
        body: 'Reduced manual reporting by 40%. The modeling work supported reported improvements of 15–20% in retention and sales.',
      },
    ],
  },
  {
    id: 'rolefit',
    index: '04',
    kicker: '04 / PERSONAL TOOL',
    meta: 'BUILDING NOW',
    title: 'Less friction.\nMore thoughtful applications.',
    summary:
      'A resume and cover-letter tool I’m refining to improve job-description alignment, skills formatting, and one-page output.',
    visual: 'rolefit',
    summaryLabel: 'Inside the build',
    blocks: [
      {
        body: 'RoleFit Studio is an ongoing personal project. Current work focuses on cleaner skill extraction and consistent one-page resume layouts. It is not yet presented as a public product.',
        link: {
          href: 'mailto:rithwiknuguri13@gmail.com?subject=Tell%20me%20about%20RoleFit%20Studio',
          label: 'Ask me about the build',
        },
      },
    ],
  },
  {
    id: 'rag',
    index: '05',
    kicker: '05 / APPLIED AI',
    meta: 'RAG PLATFORM',
    title: 'A source behind\nevery answer.',
    summary:
      'A document RAG platform with parent/child chunking, two-stage retrieval, reranking, and page citations. Built with React, Flask, PostgreSQL, ChromaDB, and Gemini.',
    visual: 'rag',
    summaryLabel: 'Inside the architecture',
    blocks: [
      {
        body: 'Designed the path from PDF upload to a cited answer, preserving document context through structured chunks and a multi-stage retrieval pipeline.',
      },
      {
        body: 'Extended the platform with API tokens, webhooks, agent-triggered forms, and audit trails. The platform remains an ongoing build.',
        link: {
          href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_ai-rag-aiengineering-activity-7442289419396599809-N77o',
          label: 'Two-stage document RAG notes',
        },
      },
    ],
  },
  {
    id: 'writing',
    index: '06',
    kicker: '06 / IDEAS IN PUBLIC',
    meta: '2026',
    title: 'Making complex AI\neasier to understand.',
    summary:
      'Writing and research on large language models, advanced ML, and retrieval architectures. Connecting technical ideas with the people who use them.',
    visual: 'writing',
    summaryLabel: 'Explore the writing',
    blocks: [
      {
        title: 'Advanced AI & Machine Learning Models',
        body: 'A practitioner’s guide spanning neural networks, transformers, RAG, and reinforcement learning.',
        link: { href: 'https://zenodo.org/records/21197092', label: 'Open-access PDF on Zenodo' },
      },
      {
        title: 'Vectorless RAG',
        body: 'Redefining Retrieval-Augmented Generation: retrieval without embeddings, using symbolic cues, rule-based indexing, and sparse representations.',
        link: {
          href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_vectorless-retrieval-augmented-generation-activity-7441855809979908096-Iq8e',
          label: 'Read the article',
        },
      },
    ],
  },
]

export type Repository = {
  name: string
  href: string
  blurb: string
  tags: string[]
}

export const repositories: Repository[] = [
  {
    name: 'us-county-atlas',
    href: 'https://github.com/Nooguri13/us-county-atlas',
    blurb:
      'Interactive 2D/3D atlas of every US county, city, and state, plus a Jacksonville property explorer.',
    tags: ['Maps', 'Public data'],
  },
  {
    name: 'ai-engineering-studio',
    href: 'https://github.com/Nooguri13/ai-engineering-studio',
    blurb:
      'A full-stack studio for RAG, agents, evals, and classical ML. Local models by default, with OpenAI and open-source APIs when you want them.',
    tags: ['React', 'FastAPI', 'RAG'],
  },
  {
    name: 'ml-eval-bench',
    href: 'https://github.com/Nooguri13/ml-eval-bench',
    blurb:
      'A runnable benchmark of ML engineering tasks: reference solutions, flawed submissions, and graders for leakage, metrics, and reproducibility.',
    tags: ['Python', 'PyTorch', 'Evals'],
  },
  {
    name: 'healthcare-agent',
    href: 'https://github.com/Nooguri13/healthcare-agent',
    blurb:
      'RAG over synthetic discharge summaries using Ollama (llama3.1:8b) and sentence-transformers, with Pydantic-validated SQLite extraction matching 36/36 fields, Hit@k retrieval evaluation, an MCP server, and pytest.',
    tags: ['RAG', 'Ollama', 'Python'],
  },
  {
    name: 'adaptive-credit-card-fraud-detection',
    href: 'https://github.com/Nooguri13/adaptive-credit-card-fraud-detection',
    blurb:
      'The research codebase behind the paper: supervised models, anomaly detection, and deep Q-learning for fraud patterns that change over time.',
    tags: ['Python', 'DQN', 'Research'],
  },
]

export const impact = [
  {
    value: '40',
    label: 'Less manual reporting',
    note: 'Automated dashboards · GKB Lab',
  },
  {
    value: '20',
    label: 'Faster data preparation',
    note: 'Rental housing research · Jacksonville',
  },
  {
    value: '25',
    label: 'Fewer recurring data issues',
    note: 'SQL validation · Kundan',
  },
] as const

export type Role = {
  when: string
  title: string
  company: string
  body: string
  tags: string[]
  proof?: Link
  proofs?: Link[]
}

export function roleProofs(role: Role): Link[] {
  if (role.proofs?.length) return role.proofs
  return role.proof ? [role.proof] : []
}

export const roles: Role[] = [
  {
    when: 'APR 2025 · MAY 2026',
    title: 'Graduate Research Assistant',
    company: 'JAX Rental Housing Project',
    body: 'Northeast Florida Center for Community Initiatives, University of North Florida. Playwright and SQL pipeline for Duval County parcels, 20% faster data preparation, and rent and sales analysis across four ZIP codes.',
    tags: ['Playwright', 'SQL'],
    proof: {
      href: 'https://jaxrentalhousingproject.domains.unf.edu/people/',
      label: 'UNF project people page',
    },
  },
  {
    when: 'January 2025 –\nDecember 2025',
    title: 'Student Researcher (Data Science)',
    company: 'Florida Data Science for Social Good (FL-DSSG), University of North Florida',
    body: 'Comparative Urban Analytics: Application of ISO 37120 for Benchmarking Jacksonville against Major Midsized U.S. Metropolitan Areas (#AI4DSSG-006). Faculty / DSSG Expert: Dr. Karthikeyan Umapathy (Professor of Computing, UNF). Community Partner: City of Jacksonville. Built an OSEMN data pipeline pulling public datasets from the U.S. Census Bureau, EPA, BLS APIs, CMS National Provider Index, Feeding America, Zillow, and mySidewalk, powering interactive Tableau dashboards that benchmark Jacksonville against 13 peer U.S. metropolitan areas on ISO 37120 sustainable-city KPIs.',
    tags: ['Python', 'SQL', 'Tableau', 'mySidewalk'],
    proofs: [
      { href: 'https://dssg.unf.edu/CollabProjectRepo.html', label: 'FL-DSSG Project Repository' },
      { href: 'https://dssg.unf.edu/', label: 'FL-DSSG Program' },
      { href: 'https://www.jacksonville.gov/', label: 'City of Jacksonville' },
    ],
  },
  {
    when: 'AUG · DEC 2025',
    title: 'Research Fellow & Digital Content Developer',
    company: 'UNF Florida Blue Center for Ethics',
    body: 'Connected AI research, writing, and digital experiences. Developed website content and published commentary on AI’s impact on work.',
    tags: ['AI Research', 'TypeScript', 'Content Strategy'],
  },
  {
    when: 'NOV 2023 · JUN 2024',
    title: 'Data Scientist Intern',
    company: 'GKB Lab Inc.',
    body: 'Translated CRM and operational data into automated reporting, KPI dashboards, and customer churn predictions.',
    tags: ['Python', 'SQL', 'Azure ML', 'Power BI'],
  },
  {
    when: 'SEP 2021 · NOV 2023',
    title: 'Data Scientist',
    company: 'Kundan Jewellers and Exporters',
    body: 'Python and SQL validation checks on Oracle payroll, sales, and inventory data, cutting data issues by 25%.',
    tags: ['Python', 'SQL'],
  },
]

export const skillGroups = [
  {
    number: '01',
    title: 'AI & Machine Learning',
    body: 'Anthropic Claude · Claude Code · OpenAI · Google Gemini · xAI Grok · RAG · Agentic patterns · MCP · Tool calling · PyTorch · TensorFlow · scikit-learn · Reinforcement learning',
  },
  {
    number: '02',
    title: 'Data & Analytics',
    body: 'Python · SQL · R · ETL · Apache Iceberg · Databricks · Tableau · Power BI · PostgreSQL · MongoDB · ChromaDB · Snowflake',
  },
  {
    number: '03',
    title: 'Cloud & Engineering',
    body: 'Azure · AWS · Google Cloud · Vertex AI · Cloud Run · React · Flask · REST APIs · TypeScript · Java · C · Git · CI/CD',
  },
] as const

export type Credential = {
  issuer: string
  title: string
  when: string
  href: string
  linkLabel: string
}

export const featuredCredentials: Credential[] = [
  {
    issuer: 'Anthropic',
    title: 'Claude 101',
    when: 'Jun 2026',
    href: 'https://verify.skilljar.com/c/8vepg5m3avs5',
    linkLabel: 'View credential',
  },
  {
    issuer: 'Anthropic',
    title: 'Claude Code 101',
    when: 'Jun 2026',
    href: 'https://verify.skilljar.com/c/gjxez42u5dwd',
    linkLabel: 'View credential',
  },
  {
    issuer: 'MongoDB',
    title: 'Building RAG Apps Using MongoDB',
    when: 'Aug 2026',
    href: 'https://www.credly.com/badges/dd1d11f9-ec78-460e-a6fd-15a238502c9d/linked_in_profile',
    linkLabel: 'View credential',
  },
]

export const credentialGroups: { id: string; label: string; items: Credential[] }[] = [
  {
    id: 'ai-agents',
    label: 'AI & agents',
    items: [
      {
        issuer: 'Databricks Academy',
        title: 'AI Agent Fundamentals',
        when: '2026',
        href: 'https://www.linkedin.com/feed/update/urn:li:activity:7439048356607459328/',
        linkLabel: 'View on LinkedIn',
      },
      {
        issuer: 'Microsoft Learn',
        title: 'Tooling, MCP, and Agent Execution Environments',
        when: 'Achievement badge',
        href: 'https://learn.microsoft.com/api/achievements/share/en-us/NooguriSaiRithwik-5675/8VZUAKNW?sharingId=8896CF4A81A9D72E',
        linkLabel: 'View credential',
      },
      {
        issuer: 'Amazon Web Services',
        title: 'AWS Educate Introduction to Generative AI',
        when: 'Jun 2025',
        href: 'https://www.credly.com/badges/d5e7ee1e-b57f-41ee-bce5-697778607640/linked_in_profile',
        linkLabel: 'View credential',
      },
      {
        issuer: 'University of North Florida',
        title: 'AI for Work and Life',
        when: 'Dec 2025',
        href: 'https://www.linkedin.com/in/sai-rithwik-nooguri/details/certifications/',
        linkLabel: 'View on LinkedIn',
      },
      {
        issuer: 'University of North Florida',
        title: 'AI Prompt Engineering Skills',
        when: 'Jun 2025',
        href: 'https://api.badgr.io/public/assertions/ghxN9HU2Q3qJzBkQztQilQ',
        linkLabel: 'View credential',
      },
      {
        issuer: 'University of North Florida',
        title: 'Introduction to AI',
        when: 'Jan 2025',
        href: 'https://api.badgr.io/public/assertions/X5X-4AZJTzq-bPZtUlgPlA',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Prompting ChatGPT with Multimodal Techniques',
        when: 'Jun 2025',
        href: 'https://www.linkedin.com/learning/certificates/af87552709bd29f2d5f9d273a86c06e188c616c9dcd7cfaefc4cdc619e66647a/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Introduction to Prompt Engineering for Generative AI',
        when: 'Jun 2025',
        href: 'https://www.linkedin.com/learning/certificates/3f512b405a87903d286ecafa1fd292d25cebbaf74eb38b6b1e0d2f2465eacb2b/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Prompt Engineering with ChatGPT',
        when: 'May 2025',
        href: 'https://www.linkedin.com/learning/certificates/15cbc5e7d7864c573a1e423dd9db06bfd438a0714bf888723ec1e03e38fda879/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'AI Show: How to Draw Anything with Azure AI and Stable Diffusion',
        when: 'May 2025',
        href: 'https://www.linkedin.com/learning/certificates/94a0f212fc32eec37387dc87831206bf63196b2579fb8f4a6c144afe059e7f97/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'What Is Generative AI?',
        when: 'Mar 2025',
        href: 'https://www.linkedin.com/learning/certificates/d27d91ac1beea831dd4a64e8341c0616de6bfec7f8389dfad78d26cea1dc5990/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Demystifying ChatGPT and Generative AI: What Every Professional Needs to Know',
        when: 'Apr 2025',
        href: 'https://www.linkedin.com/learning/certificates/a562958115837814591e5deddbd39834dc8a580653a8115de66a617dd67da291/',
        linkLabel: 'View credential',
      },
    ],
  },
  {
    id: 'data-cloud',
    label: 'Data & cloud',
    items: [
      {
        issuer: 'MongoDB',
        title: 'MongoDB Database Administrator',
        when: 'Aug 2026',
        href: 'https://www.credly.com/badges/fe000d66-e595-4ff3-83c5-5b462ebdd57e/linked_in_profile',
        linkLabel: 'View credential',
      },
      {
        issuer: 'MongoDB',
        title: 'Securing MongoDB Self-Managed Networking',
        when: 'Aug 2026',
        href: 'https://www.credly.com/badges/05f9a44a-9743-4e83-96aa-76b69d3c4dda/linked_in_profile',
        linkLabel: 'View credential',
      },
      {
        issuer: 'NPTEL',
        title: 'Data Analytics with Python',
        when: 'May 2023',
        href: 'https://www.linkedin.com/in/sai-rithwik-nooguri/details/certifications/',
        linkLabel: 'View on LinkedIn',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Advanced Tableau Desktop',
        when: 'May 2025',
        href: 'https://www.linkedin.com/learning/certificates/f00ebd87618fe6f8197c9921ce515c07c0d99bebcff6eac50e5c90492053f38e/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'SQL for Data Analysis',
        when: 'Mar 2025',
        href: 'https://www.linkedin.com/learning/certificates/6d28ad6d6baba69337d6bb48e4bedf782820c5408e17a9e5e42ecd96c43d0945/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Azure Database for MySQL',
        when: 'May 2025',
        href: 'https://www.linkedin.com/learning/certificates/64b8bc913816a0905c2aefe751842f0da436d3b28916e0ab6057da7e64833a3c/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'DevOps for Data Scientists',
        when: 'May 2025',
        href: 'https://www.linkedin.com/learning/certificates/0b9504d587f494d8df572f974859d1565bcc1e22aab8294981ed46c114834161/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Building Web3 Decentralized Apps in Ethereum',
        when: 'Apr 2025',
        href: 'https://www.linkedin.com/learning/certificates/817cdebf887077599e21db009e6d977f107a7eef14f17fcdcabe75d8edc8dc76/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Microsoft Azure Data Fundamentals (DP-900) Cert Prep by Microsoft Press',
        when: 'May 2025 · Exam preparation',
        href: 'https://www.linkedin.com/learning/certificates/837d1b52c05638f3c305c861c58d7c7c06fda3b82e528a35759b75166e1e6360/',
        linkLabel: 'View credential',
      },
      {
        issuer: 'LinkedIn Learning',
        title: 'Azure AI Engineer Associate (AI-102) Cert Prep: Implement Generative AI Solutions',
        when: 'May 2025 · Exam preparation',
        href: 'https://www.linkedin.com/learning/certificates/ce1e3edcd0c71810382ca1a05ca2d2934569b55b6e00b598354cb932d12cbb9b/',
        linkLabel: 'View credential',
      },
    ],
  },
  {
    id: 'research-ethics',
    label: 'Research ethics',
    items: [
      {
        issuer: 'CITI Program',
        title: 'Data or Specimens Only Research',
        when: 'May 2025 · Valid through May 2028',
        href: 'https://www.citiprogram.org/verify/?wa49c2f80-17b0-496f-b305-4a9b9b39f859-69732812',
        linkLabel: 'View credential',
      },
      {
        issuer: 'CITI Program',
        title: 'Responsible Conduct of Research for Engineers',
        when: 'May 2025',
        href: 'https://www.citiprogram.org/verify/?w6bd92eb0-01ce-4ae1-876d-3fae47139b6e-69725678',
        linkLabel: 'View credential',
      },
      {
        issuer: 'CITI Program',
        title: 'Research Administrators and Staff',
        when: 'May 2025 · Valid through May 2028',
        href: 'https://www.citiprogram.org/verify/?we6a5d7ea-4f19-44aa-b5bc-5f6b109ddd62-69725677',
        linkLabel: 'View credential',
      },
      {
        issuer: 'CITI Program',
        title: 'IACUC Researchers and Students',
        when: 'May 2025 · Valid through May 2028',
        href: 'https://www.citiprogram.org/verify/?wf34d4cc5-723e-4049-8548-c71c5fddd7b0-69725676',
        linkLabel: 'View credential',
      },
      {
        issuer: 'CITI Program',
        title: 'Dual Use Research of Concern (DURC)',
        when: 'Expired May 2026',
        href: 'https://www.citiprogram.org/verify/?w034fa0c5-6822-43a2-b4e1-e57a494ebe4a-69725680',
        linkLabel: 'View credential',
      },
      {
        issuer: 'CITI Program',
        title: 'Conflicts of Interest',
        when: 'May 2025 · Valid through May 2029',
        href: 'https://www.citiprogram.org/verify/?wf3e6beef-c183-49ef-ac85-4e0115cd03ee-69725679',
        linkLabel: 'View credential',
      },
    ],
  },
]

export const specialties = [
  'Applied AI',
  'Data Engineering',
  'Machine Learning',
  'Analytics',
  'Research',
] as const

export const workCategories = ['All', 'AI & LLMs', 'Data Engineering', 'ML & Research', '3D & Dashboards'] as const
export type WorkCategory = (typeof workCategories)[number]

const categoryById: Record<string, Exclude<WorkCategory, 'All'>> = {
  dssg: 'Data Engineering',
  housing: 'Data Engineering',
  fraud: 'ML & Research',
  churn: 'ML & Research',
  rolefit: 'AI & LLMs',
  rag: 'AI & LLMs',
  writing: 'AI & LLMs',
  'us-county-atlas': '3D & Dashboards',
  'ai-engineering-studio': 'AI & LLMs',
  'ml-eval-bench': 'ML & Research',
  'adaptive-credit-card-fraud-detection': 'ML & Research',
  'healthcare-agent': 'AI & LLMs',
}

export function categoryOf(id: string): Exclude<WorkCategory, 'All'> {
  return categoryById[id] ?? 'ML & Research'
}

export const projectStack: Record<string, string> = {
  dssg: 'Python · SQL · Tableau · mySidewalk',
  housing: 'Python · C · ETL · Tableau · Parquet',
  fraud: 'Python · scikit-learn · TensorFlow · Deep Q-Learning',
  churn: 'Python · SQL · Azure ML · Power BI',
  rolefit: 'Personal build, still in progress',
  rag: 'React · Flask · PostgreSQL · ChromaDB · Gemini',
  writing: 'Essays and a practitioner’s guide',
}

export type Publication = {
  id: string
  kind: string
  title: string
  venue?: string
  summary: string
  links: Link[]
}

export const publications: Publication[] = [
  {
    id: 'fraud-paper',
    kind: 'Paper',
    title: 'Adaptive Credit Card Fraud Detection Using Machine Learning and Deep Reinforcement Learning',
    venue:
      'International Journal of Scientific Research & Engineering Trends (IJSRET), Vol. 11, Issue 4, July–Aug 2025 (posted Sept 15, 2025). ISSN 2395-566X. University of North Florida. Sole author.',
    summary:
      'Uses SMOTE for class imbalance, benchmarks Logistic Regression, Random Forest, XGBoost, MLP, Isolation Forest, and Local Outlier Factor, then frames fraud detection as sequential decision-making with a Deep Q-Learning Network that outperformed standard classifiers on precision, recall, and F1.',
    links: [
      { href: 'https://doi.org/10.5281/zenodo.17119185', label: 'DOI 10.5281/zenodo.17119185' },
      {
        href: 'https://ijsret.com/2025/09/15/adaptive-credit-card-fraud-detection-using-machine-learning-and-deep-reinforcement-learning_699/',
        label: 'IJSRET article',
      },
      { href: 'https://ijsret.com/wp-content/uploads/IJSRET_V11_issue4_292.pdf', label: 'PDF' },
      { href: 'https://github.com/Nooguri13/adaptive-credit-card-fraud-detection', label: 'Code' },
    ],
  },
  {
    id: 'llm-survey',
    kind: 'Paper',
    title:
      'From Words to Intelligence: A Comprehensive Survey of Large Language Models and Their Transformative Role in Natural Language Processing',
    venue: 'IJSRET, Vol. 12, Issue 2, Mar–Apr 2026 (posted Apr 17, 2026). ISSN 2395-566X. Sole author.',
    summary:
      'Traces NLP from rule-based and statistical methods to Transformers (BERT, GPT-3, T5, LLaMA, GPT-4), covering pre-training, LoRA fine-tuning, RLHF alignment, GLUE/SuperGLUE/MMLU benchmarks, hallucination, bias, and explainability, and applications across healthcare, education, law, and code.',
    links: [
      { href: 'https://doi.org/10.5281/zenodo.19630886', label: 'DOI 10.5281/zenodo.19630886' },
      {
        href: 'https://ijsret.com/2026/04/17/from-words-to-intelligence-a-comprehensive-survey-of-large-language-models-and-their-transformative-role-in-natural-language-processing/',
        label: 'IJSRET article',
      },
      { href: 'https://ijsret.com/wp-content/uploads/IJSRET_V12_issue2_427.pdf', label: 'PDF' },
    ],
  },
  {
    id: 'book',
    kind: 'Book · July 2026',
    title:
      "The Practitioner's Book of Advanced AI and Machine Learning Models: From Representation Learning to Foundation Models",
    venue: '16 chapters. 161 pages print / 146 pages Kindle. ISBN-13 979-8185815533.',
    summary:
      'Runs from neural network foundations to transformers, LLMs, LoRA fine-tuning, RAG, diffusion models, graph neural networks, reinforcement learning, and tabular foundation models, ending with a foreclosure-risk case study. Includes runnable PyTorch code, exercises, and a glossary in every chapter.',
    links: [
      { href: 'https://zenodo.org/records/21197092', label: 'Free open-access PDF · DOI 10.5281/zenodo.21197092' },
      { href: 'https://www.amazon.com/Practitioners-Advanced-Machine-Learning-Models/dp/B0H82QFQMS', label: 'Amazon hardcover' },
      {
        href: 'https://www.amazon.com/Practitioners-Advanced-Machine-Learning-Models-ebook/dp/B0H82563G9',
        label: 'Amazon Kindle',
      },
    ],
  },
  {
    id: 'spinnaker',
    kind: 'Op-ed · Nov 5, 2025',
    title: 'OPINION: AI is reshaping the job market. Students need to catch up.',
    venue: 'UNF Spinnaker',
    summary:
      'Argues AI is transforming roles rather than merely eliminating them, and calls for AI literacy and ethics across every major.',
    links: [
      {
        href: 'https://unfspinnaker.com/112460/opinions/opinion-ai-is-reshaping-the-job-market-students-need-to-catch-up/',
        label: 'Read the op-ed',
      },
      { href: 'https://unfspinnaker.com/staff_name/sai-rithwik-nooguri/', label: 'Author page' },
    ],
  },
  {
    id: 'vectorless',
    kind: 'Article · Mar 23, 2026',
    title: 'Redefining Retrieval-Augmented Generation (RAG): Moving Beyond Dense Vectors',
    summary:
      'Retrieval without embeddings, using symbolic cues, rule-based indexing, and sparse representations for lower latency and clearer sourcing.',
    links: [
      {
        href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_vectorless-retrieval-augmented-generation-activity-7441855809979908096-Iq8e',
        label: 'Read on LinkedIn',
      },
    ],
  },
  {
    id: 'two-stage-rag',
    kind: 'Architecture note',
    title: 'Two-stage document RAG platform',
    summary: 'Build notes on a two-stage document RAG architecture.',
    links: [
      {
        href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_ai-rag-aiengineering-activity-7442289419396599809-N77o',
        label: 'Read on LinkedIn',
      },
    ],
  },
  {
    id: 'pageindex',
    kind: 'Architecture note',
    title: 'PageIndex reasoning-based retrieval',
    summary: 'Notes on PageIndex, a reasoning-based retrieval approach.',
    links: [
      {
        href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_introducing-pageindex-a-new-reasoning-based-activity-7434647303333875713-XgS6',
        label: 'Read on LinkedIn',
      },
    ],
  },
]

export const honors: { title: string; when: string; body: string; href: string; label: string }[] = [
  {
    title: 'UNF HIAC Honorary Member',
    when: '2026–2027',
    body: 'Named Honorary Member by the UNF Health Informatics Student Group.',
    href: 'https://www.linkedin.com/posts/unf-hiac_unf-hiac-healthinformatics-activity-7484996729294069760-LnBH',
    label: 'View the announcement',
  },
  {
    title: 'AI and Workforce Implications',
    when: 'NEFL RIMS / UNF / Aon Education Session',
    body: 'Community education session on AI and workforce implications.',
    href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_ai-workforce-riskmanagement-activity-7423094966048169984-_ef3',
    label: 'View the session note',
  },
]

export const degree = {
  school: 'University of North Florida',
  title: 'Master of Science in Computing and Information Sciences (Data Science)',
  href: 'https://www.linkedin.com/posts/sai-rithwik-nooguri_just-received-my-diploma-from-university-activity-7463623757740535809-TrGg',
  label: 'View the diploma note',
}

export const orbitSkills = [
  'Python',
  'PyTorch',
  'TensorFlow',
  'scikit-learn',
  'SQL',
  'React',
  'TypeScript',
  'Three.js',
  'FastAPI',
  'Docker',
  'AWS',
  'Azure',
  'Databricks',
  'Power BI',
  'Tableau',
  'PostgreSQL',
  'Gemini',
  'RAG',
  'Flask',
  'LangChain',
] as const

export const credentialCount =
  featuredCredentials.length + credentialGroups.reduce((sum, group) => sum + group.items.length, 0)

export function flatCredentials() {
  return [
    ...featuredCredentials.map((item) => ({ ...item, group: 'Featured' })),
    ...credentialGroups.flatMap((group) => group.items.map((item) => ({ ...item, group: group.label }))),
  ]
}
