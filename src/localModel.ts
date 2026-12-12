/** A prebuilt WebLLM row, narrowed to the fields the picker needs. */
export type InstructCandidate = {
  model_id: string
  model_type?: number | string
  vram_required_MB?: number
  low_resource_required?: boolean
  overrides?: { context_window_size?: number }
}

/**
 * SmolLM2-135M is too weak to keep a strict fact prompt, and this package
 * only ships it unquantized. 300M is the floor; q4f16_1 is the small download.
 */
const MIN_PARAMS_MILLIONS = 300

function parameterMillions(modelId: string) {
  const millions = modelId.match(/(\d+(?:\.\d+)?)M(?![a-z])/i)
  if (millions) return Number(millions[1])
  const billions = modelId.match(/(\d+(?:\.\d+)?)B(?![a-z])/i)
  if (billions) return Number(billions[1]) * 1000
  return null
}

function isCompactInstruct(model: InstructCandidate) {
  const id = model.model_id
  if (!/(instruct|-it-|chat)/i.test(id)) return false
  if (/vision|embed|whisper|llava|clip/i.test(id)) return false
  if (!id.includes('q4f16_1')) return false
  if (/-1k$/i.test(id)) return false
  if (model.model_type === 1 || model.model_type === 2) return false
  if (model.model_type === 'embedding' || model.model_type === 'VLM') return false
  if (model.low_resource_required === false) return false
  const context = model.overrides?.context_window_size
  if (context != null && context < 2048) return false
  const params = parameterMillions(id)
  return params != null && params >= MIN_PARAMS_MILLIONS
}

function bySize(a: InstructCandidate, b: InstructCandidate) {
  const paramDelta = (parameterMillions(a.model_id) ?? Number.POSITIVE_INFINITY) - (parameterMillions(b.model_id) ?? Number.POSITIVE_INFINITY)
  if (paramDelta !== 0) return paramDelta
  return (a.vram_required_MB ?? Number.POSITIVE_INFINITY) - (b.vram_required_MB ?? Number.POSITIVE_INFINITY)
}

/** Smallest reliable q4f16_1 instruct model. On web-llm 0.2.89 this is SmolLM2-360M-Instruct-q4f16_1-MLC. */
export function pickSmallestInstructModel(models: readonly InstructCandidate[]) {
  const chosen = models.filter(isCompactInstruct).sort(bySize)[0]
  if (!chosen) throw new Error('prebuiltAppConfig.model_list has no compact instruct model.')
  return chosen.model_id
}
