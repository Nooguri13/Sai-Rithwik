import type { MLCEngine } from '@mlc-ai/web-llm'
import { verifiedFactSheet } from './knowledge'
import { pickSmallestInstructModel, type InstructCandidate } from './localModel'

export type LoadProgress = {
  progress: number
  text: string
}

type NavigatorWithGpu = Navigator & { gpu?: unknown }

let enginePromise: Promise<MLCEngine> | null = null
let modelId = ''
const progressListeners = new Set<(report: LoadProgress) => void>()

export function hasWebGPU() {
  if (typeof navigator === 'undefined') return false
  const gpu = (navigator as NavigatorWithGpu).gpu
  return gpu != null
}

export function selectedLocalModelId() {
  return modelId
}

/** WebLLM reports progress in 0–1. Treat a value above 1 as an already-scaled percent. */
export function progressPercent(progress: number) {
  if (!Number.isFinite(progress)) return 0
  const scaled = progress <= 1 ? progress * 100 : progress
  return Math.max(0, Math.min(100, Math.round(scaled)))
}

function emit(progress: number, text: string) {
  const report = { progress, text }
  for (const listener of progressListeners) listener(report)
}

function systemPrompt() {
  return [
    'You are the creative assistant inside Sai Rithwik Nooguri’s portfolio at https://www.sairithwik.com/.',
    'Write with warmth, wit, and a conversational rhythm. Sound like a well-read person, not a press release.',
    'You are not Sai. Speak about him in the third person.',
    'Use only the verified facts below. They are the complete source of truth.',
    'Never invent degrees, schools, employers, titles, dates, metrics, awards, publications, or links.',
    'If a detail is not written below, say you do not have it and give the enquiry form URL exactly as written in the facts.',
    'Never output a URL that does not appear in the verified facts.',
    'Keep the reply under 140 words unless the visitor explicitly asks for a list.',
    '',
    'VERIFIED FACTS',
    verifiedFactSheet(),
  ].join('\n')
}

async function loadEngine() {
  if (!hasWebGPU()) throw new Error('WebGPU is not available in this browser.')
  const webllm = await import('@mlc-ai/web-llm')
  modelId = pickSmallestInstructModel(webllm.prebuiltAppConfig.model_list as InstructCandidate[])
  emit(0, 'Starting the local model…')
  return webllm.CreateMLCEngine(modelId, {
    initProgressCallback: (report) => emit(report.progress, report.text),
  })
}

/** Downloads and caches the model on first call. Later calls reuse the same engine. */
export function ensureLocalEngine(onProgress?: (report: LoadProgress) => void) {
  if (!hasWebGPU()) return Promise.reject(new Error('WebGPU is not available in this browser.'))
  if (onProgress) progressListeners.add(onProgress)
  if (!enginePromise) {
    enginePromise = loadEngine().catch((error: unknown) => {
      enginePromise = null
      modelId = ''
      throw error
    })
  }
  return enginePromise.finally(() => {
    if (onProgress) progressListeners.delete(onProgress)
  })
}

export async function stopLocalGeneration() {
  const pending = enginePromise
  if (!pending) return
  try {
    const engine = await pending
    await engine.interruptGenerate()
  } catch {
    // Nothing is generating, or the model never finished loading.
  }
}

export async function streamCreativeAnswer(question: string, onDelta: (text: string) => void, onProgress?: (report: LoadProgress) => void) {
  const engine = await ensureLocalEngine(onProgress)
  const chunks = await engine.chat.completions.create({
    messages: [
      { role: 'system', content: systemPrompt() },
      { role: 'user', content: question },
    ],
    temperature: 0.5,
    top_p: 0.9,
    repetition_penalty: 1.05,
    max_tokens: 240,
    stream: true,
  })
  let reply = ''
  for await (const chunk of chunks) {
    const delta = chunk.choices[0]?.delta?.content ?? ''
    if (!delta) continue
    reply += delta
    onDelta(reply)
  }
  const full = (await engine.getMessage()).trim() || reply.trim()
  if (!full) throw new Error('The local model returned an empty reply.')
  if (full !== reply) onDelta(full)
  return full
}
