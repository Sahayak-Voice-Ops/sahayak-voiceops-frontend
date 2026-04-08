export type CallStatus = 'in_progress' | 'completed' | 'failed'
export type Intent =
  | 'policy_status'
  | 'claim_issue'
  | 'premium_discrepancy'
  | 'emi_reminder'
  | 'onboarding'
  | 'other'
export type Urgency = 'low' | 'medium' | 'high' | 'critical'
export type Sentiment = 'positive' | 'neutral' | 'negative' | 'frustrated'
export type SarvamVoice =
  | 'meera'
  | 'pavithra'
  | 'maitreyi'
  | 'arvind'
  | 'amol'
  | 'amartya'
  | 'diya'
  | 'neel'
  | 'misha'
  | 'vian'
  | 'arjun'
  | 'maya'

export interface HealthResponse {
  status: 'ok' | 'degraded'
  db: string
  environment: string
}

export interface CallListItem {
  id: string
  customer_phone: string | null
  language_detected: string | null
  call_status: CallStatus
  started_at: string
  ended_at: string | null
  avg_latency_ms: number | null
  intent: Intent | null
  sentiment: Sentiment | null
  urgency: Urgency | null
}

export interface TranscriptChunk {
  id: string
  sequence_no: number | null
  start_ms: number | null
  end_ms: number | null
  text: string
  speaker: string | null
  is_final: boolean
}

export interface CallSummary {
  summary_text: string | null
  intent: Intent | null
  urgency: Urgency | null
  sentiment: Sentiment | null
  follow_up_required: boolean
  action_items: string[]
}

export interface TokenUsage {
  prompt: number
  completion: number
  total: number
}

export interface ModelLog {
  task_name: string | null
  prompt_version: string | null
  model_name: string | null
  latency_ms: number | null
  token_usage: TokenUsage
  error_code: string | null
  fallback_triggered: boolean
  created_at: string
}

export interface CallDetail extends CallListItem {
  stt_provider: string
  llm_provider: string
  transcript: TranscriptChunk[]
  summary: CallSummary | null
  model_logs: ModelLog[]
}

export interface UploadAudioResponse {
  call_id: string
  message: string
  chunk_count: number
}

export interface UploadDocumentResponse {
  document_id: string
  filename: string
  extracted_chars: number
  preview: string
}

export interface SummarizeResponse {
  call_id: string
  intent: Intent
  urgency: Urgency
}

// WebSocket message union
export type WsMessage =
  | { type: 'session_start'; call_id: string }
  | { type: 'interim'; text: string; is_final: false }
  | { type: 'final'; text: string; is_final: true; sequence_no: number }
  | {
      type: 'assist'
      suggested_response: string
      missing_verification: string[]
      escalate: boolean
      escalation_reason: string | null
    }
  | ({ type: 'summary' } & CallSummary)
  | { type: 'error'; message: string }
  | { type: 'session_end' }
