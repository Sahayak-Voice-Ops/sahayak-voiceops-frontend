import type {
  CallDetail,
  CallListItem,
  HealthResponse,
  SarvamVoice,
  SummarizeResponse,
  UploadAudioResponse,
  UploadDocumentResponse,
} from '@/types/api'

const BASE = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'

async function req<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE}${path}`, init)
  if (!res.ok) {
    const text = await res.text().catch(() => res.statusText)
    throw new Error(`API ${path}: ${res.status} ${text}`)
  }
  return res.json() as Promise<T>
}

export const api = {
  health(): Promise<HealthResponse> {
    return req('/health')
  },

  getCalls(params?: {
    limit?: number
    offset?: number
    status?: string
  }): Promise<CallListItem[]> {
    const qs = new URLSearchParams()
    if (params?.limit != null) qs.set('limit', String(params.limit))
    if (params?.offset != null) qs.set('offset', String(params.offset))
    if (params?.status) qs.set('status', params.status)
    const query = qs.toString() ? `?${qs}` : ''
    return req(`/calls${query}`)
  },

  getCall(id: string): Promise<CallDetail> {
    return req(`/calls/${id}`)
  },

  summarize(id: string): Promise<SummarizeResponse> {
    return req(`/calls/${id}/summarize`, { method: 'POST' })
  },

  async uploadAudio(file: File, phone?: string): Promise<UploadAudioResponse> {
    const form = new FormData()
    form.append('file', file)
    if (phone) form.append('customer_phone', phone)
    return req('/upload/audio', { method: 'POST', body: form })
  },

  async uploadDocument(
    file: File,
    callId?: string
  ): Promise<UploadDocumentResponse> {
    const form = new FormData()
    form.append('file', file)
    if (callId) form.append('call_id', callId)
    return req('/upload/document', { method: 'POST', body: form })
  },

  ttsUrl(id: string, voice: SarvamVoice = 'meera', customText?: string): string {
    const qs = new URLSearchParams({ voice })
    if (customText) qs.set('custom_text', customText)
    return `${BASE}/calls/${id}/tts?${qs}`
  },
}
