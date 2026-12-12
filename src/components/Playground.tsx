import { useMemo, useState } from 'react'
import { ExternalLink } from './ExternalLink'

const ATLAS = 'https://nooguri13.github.io/us-county-atlas/'

type Chunk = {
  id: string
  source: string
  text: string
  tags: string[]
}

const corpus: Chunk[] = [
  {
    id: 'c1',
    source: 'Demo note · retrieval',
    text: 'Vectorless retrieval skips dense embeddings. It ranks passages with symbolic cues, sparse term overlap, and rule-based indexes so the match stays easy to cite.',
    tags: ['vectorless', 'sparse', 'symbolic', 'citation'],
  },
  {
    id: 'c2',
    source: 'Demo note · dense search',
    text: 'Dense vector RAG embeds the query and each chunk, then ranks by similarity. The score is compact, but the reason for a hit is harder to point at.',
    tags: ['dense', 'embedding', 'similarity'],
  },
  {
    id: 'c3',
    source: 'Demo note · fraud',
    text: 'Fraud detection can be a sequence of decisions. A threshold trades missed fraud against false alarms, and a Deep Q-Learning policy can learn that tradeoff.',
    tags: ['fraud', 'threshold', 'dqn', 'decision'],
  },
  {
    id: 'c4',
    source: 'Demo note · housing',
    text: 'A Duval County parcel pipeline cleans rental and sales records so researchers can compare affordability across ZIP codes.',
    tags: ['duval', 'parcel', 'rent', 'zip'],
  },
  {
    id: 'c5',
    source: 'Demo note · models',
    text: 'Logistic regression, XGBoost, and a Deep Q-Network are different ways to score a transaction. The score is not the same thing as the decision threshold.',
    tags: ['logistic', 'xgboost', 'dqn', 'score'],
  },
]

const sampleQueries = [
  'How does vectorless retrieval stay explainable?',
  'Dense embeddings versus sparse rules',
  'Thresholds for evolving fraud',
  'Duval County rental parcels',
]

function tokens(value: string) {
  return value.toLowerCase().split(/[^a-z0-9]+/).filter((token) => token.length > 2)
}

function denseScore(query: string, chunk: Chunk) {
  const q = new Set(tokens(query))
  const c = tokens(`${chunk.text} ${chunk.tags.join(' ')}`)
  if (!q.size || !c.length) return 0
  const overlap = c.filter((token) => q.has(token)).length
  return overlap / Math.sqrt(q.size * c.length)
}

function vectorlessScore(query: string, chunk: Chunk) {
  const q = tokens(query)
  const hits = q.filter((token) => chunk.text.toLowerCase().includes(token) || chunk.tags.includes(token))
  const rules = chunk.tags.filter((tag) => q.some((token) => tag.includes(token) || token.includes(tag)))
  return { score: hits.length + rules.length * 1.4, hits, rules }
}

function highlight(text: string, hits: string[]) {
  if (!hits.length) return text
  const pattern = new RegExp(`(${hits.map((hit) => hit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig')
  const parts = text.split(pattern)
  return parts.map((part, index) =>
    hits.some((hit) => hit.toLowerCase() === part.toLowerCase()) ? <mark key={index}>{part}</mark> : <span key={index}>{part}</span>,
  )
}

export function Playground() {
  const [query, setQuery] = useState(sampleQueries[0])
  const [mode, setMode] = useState<'dense' | 'vectorless'>('vectorless')
  const [model, setModel] = useState<'logistic' | 'xgboost' | 'dqn'>('dqn')
  const [threshold, setThreshold] = useState(0.5)

  const ranked = useMemo(() => {
    return corpus
      .map((chunk) => {
        if (mode === 'dense') {
          return { chunk, score: denseScore(query, chunk), hits: tokens(query).filter((token) => chunk.text.toLowerCase().includes(token)), rules: [] as string[] }
        }
        const result = vectorlessScore(query, chunk)
        return { chunk, score: result.score, hits: result.hits, rules: result.rules }
      })
      .sort((a, b) => b.score - a.score)
  }, [mode, query])

  const fraud = useMemo(() => scoreFraud(model, threshold), [model, threshold])

  return (
    <section className="section lab" id="lab">
      <div className="section-heading">
        <p className="eyebrow">INTERACTIVE ML LAB</p>
        <h2>
          Try the ideas.
          <br />
          <span>Nothing leaves the browser.</span>
        </h2>
        <p>Two sandboxes illustrate retrieval and fraud-threshold tradeoffs. They are teaching tools, not live models.</p>
      </div>

      <article className="lab-card">
        <header>
          <h3>Vector vs. vectorless RAG</h3>
          <p>Inspired by the March 2026 note on retrieval beyond dense vectors. The corpus is a small demo set.</p>
        </header>
        <div className="lab-controls">
          <div className="pills" role="group" aria-label="Retrieval mode">
            <button type="button" aria-pressed={mode === 'dense'} onClick={() => setMode('dense')}>Dense vector RAG</button>
            <button type="button" aria-pressed={mode === 'vectorless'} onClick={() => setMode('vectorless')}>Vectorless RAG</button>
          </div>
          <div className="chips">
            {sampleQueries.map((item) => (
              <button key={item} type="button" onClick={() => setQuery(item)}>{item}</button>
            ))}
          </div>
          <input value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Retrieval query" placeholder="Type a query" />
        </div>
        <div className="lab-split">
          <ol className="rank-list">
            {ranked.map((row, index) => (
              <li key={row.chunk.id}>
                <div className="rank-top">
                  <span>#{index + 1}</span>
                  <strong>{row.score.toFixed(2)}</strong>
                </div>
                <p className="pub-venue">{row.chunk.source}</p>
                <p>{highlight(row.chunk.text, row.hits)}</p>
                <p className="cite">Chunk {row.chunk.id} · {row.hits.length ? `matched: ${row.hits.join(', ')}` : 'no term hit'}</p>
              </li>
            ))}
          </ol>
          <aside className="lab-aside">
            <p className="eyebrow">{mode === 'dense' ? 'DENSE' : 'VECTORLESS'}</p>
            <h4>{mode === 'dense' ? 'Similarity score' : 'Symbolic, sparse, and rules'}</h4>
            <p>
              {mode === 'dense'
                ? 'Each chunk is scored by overlap in a tiny bag-of-words vector. The number is compact. The reason for the rank is indirect.'
                : 'Ranking uses term hits plus rule tags. Each match can be named, which is the explainability the vectorless note argues for.'}
            </p>
            <div className="meter">
              <span>Simulated relative latency</span>
              <i style={{ width: mode === 'dense' ? '78%' : '42%' }} />
            </div>
            <p className="cite">Illustrative only. Not a timed benchmark.</p>
            <ExternalLink href="https://www.linkedin.com/posts/sai-rithwik-nooguri_vectorless-retrieval-augmented-generation-activity-7441855809979908096-Iq8e">
              Read the Vectorless RAG note ↗
            </ExternalLink>
          </aside>
        </div>
      </article>

      <article className="lab-card">
        <header>
          <h3>Fraud threshold and cost</h3>
          <p>An interactive illustration of the 2025 IJSRET paper’s idea: the threshold is a decision, and models score transactions differently. These counts are simulated.</p>
        </header>
        <div className="lab-controls">
          <div className="pills" role="group" aria-label="Fraud model">
            {([
              ['logistic', 'Logistic Regression'],
              ['xgboost', 'XGBoost'],
              ['dqn', 'Deep Q-Learning (DQN)'],
            ] as const).map(([id, label]) => (
              <button key={id} type="button" aria-pressed={model === id} onClick={() => setModel(id)}>{label}</button>
            ))}
          </div>
          <label className="threshold">
            Threshold {threshold.toFixed(2)}
            <input type="range" min="0.05" max="0.95" step="0.05" value={threshold} onChange={(event) => setThreshold(Number(event.target.value))} />
          </label>
        </div>
        <div className="lab-split">
          <div>
            <table className="matrix">
              <caption>Simulated confusion matrix</caption>
              <tbody>
                <tr><th></th><th>Predicted fraud</th><th>Predicted legit</th></tr>
                <tr><th>Actual fraud</th><td>{fraud.tp}</td><td>{fraud.fn}</td></tr>
                <tr><th>Actual legit</th><td>{fraud.fp}</td><td>{fraud.tn}</td></tr>
              </tbody>
            </table>
            <p className="cite">False alarms: {fraud.fp}. Missed fraud: {fraud.fn}.</p>
          </div>
          <div className="bars">
            <Metric name="Precision" value={fraud.precision} />
            <Metric name="Recall" value={fraud.recall} />
            <Metric name="F1" value={fraud.f1} />
            <p className="cite">Illustrative simulation of the paper’s concepts, not the published scores.</p>
            <ExternalLink href="https://doi.org/10.5281/zenodo.17119185">IJSRET DOI ↗</ExternalLink>
            <ExternalLink href="https://github.com/Nooguri13/adaptive-credit-card-fraud-detection">GitHub repo ↗</ExternalLink>
          </div>
        </div>
      </article>
    </section>
  )
}

function Metric({ name, value }: { name: string; value: number }) {
  return (
    <div className="meter">
      <span>{name} {(value * 100).toFixed(0)}%</span>
      <i style={{ width: `${Math.round(value * 100)}%` }} />
    </div>
  )
}

const populations: Record<'logistic' | 'xgboost' | 'dqn', { fraud: number; score: number }[]> = {
  logistic: mix(8, 16, 0.42, 0.18),
  xgboost: mix(8, 16, 0.62, 0.22),
  dqn: mix(8, 16, 0.78, 0.28),
}

function mix(frauds: number, legits: number, fraudCenter: number, legitCenter: number) {
  const rows: { fraud: number; score: number }[] = []
  for (let i = 0; i < frauds; i += 1) rows.push({ fraud: 1, score: clamp(fraudCenter + ((i % 5) - 2) * 0.08) })
  for (let i = 0; i < legits; i += 1) rows.push({ fraud: 0, score: clamp(legitCenter + ((i % 7) - 3) * 0.06) })
  return rows
}

function clamp(value: number) {
  return Math.min(0.97, Math.max(0.03, value))
}

function scoreFraud(model: 'logistic' | 'xgboost' | 'dqn', threshold: number) {
  let tp = 0
  let fp = 0
  let fn = 0
  let tn = 0
  for (const row of populations[model]) {
    const predicted = row.score >= threshold
    if (row.fraud && predicted) tp += 1
    else if (!row.fraud && predicted) fp += 1
    else if (row.fraud && !predicted) fn += 1
    else tn += 1
  }
  const precision = tp + fp === 0 ? 0 : tp / (tp + fp)
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn)
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall)
  return { tp, fp, fn, tn, precision, recall, f1 }
}

export const atlasUrl = ATLAS
