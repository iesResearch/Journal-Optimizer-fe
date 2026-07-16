import { apiBaseURL, axiosInstance } from './index'

export interface apiQueryStreamParams {
  question: string
}

export interface StreamChunk {
  status: 'streaming' | 'success' | 'error'
  content: string
  done: boolean
  full_response: string
  message?: string
  issn_list?: string[]
  error?: boolean
  error_code?: 'USAGE_LIMIT_EXCEEDED'
  limit?: number
  remaining?: number
  current_usage?: number
  chat_id?: string
}

type OnChunkCallback = (chunk: StreamChunk) => void
type OnCompleteCallback = (finalChunk: StreamChunk) => void
type OnErrorCallback = (error: Error) => void

const { abortThenCreateNewSignal } = useAbortControl()

export async function apiAISearch(
  params: apiQueryStreamParams,
  callbacks: {
    onChunk?: OnChunkCallback
    onComplete?: OnCompleteCallback
    onError?: OnErrorCallback
  },
): Promise<{ ok: boolean, reason?: 'cancel' | 'unknown' }> {
  const signal = abortThenCreateNewSignal('apiAISearch')

  try {
    const baseURL = `${apiBaseURL}/ai_api/api/query/stream`

    const response = await fetch(baseURL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Authorization': axiosInstance.defaults.headers.common.Authorization as string,
      },
      body: JSON.stringify(params),
      signal,
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    if (!response.body) {
      throw new Error('Response body is null')
    }

    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()

      if (done) {
        break
      }

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (line.trim() === '') {
          continue
        }

        if (line.startsWith('data: ')) {
          const jsonStr = line.slice(6)
          try {
            const chunk = JSON.parse(jsonStr) as StreamChunk
            callbacks.onChunk?.(chunk)

            if (chunk.done || chunk.status === 'success') {
              callbacks.onComplete?.(chunk)
              return { ok: true }
            }
          }
          catch (error) {
            console.error('Failed to parse chunk:', error)
          }
        }
      }
    }

    return { ok: true }
  }
  catch (err) {
    if (err instanceof Error && err.name === 'AbortError') {
      return { ok: false, reason: 'cancel' }
    }

    console.error('apiAISearch', err)
    callbacks.onError?.(err instanceof Error ? err : new Error(String(err)))
    return { ok: false, reason: 'unknown' }
  }
}
