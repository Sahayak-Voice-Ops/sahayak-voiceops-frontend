'use client'

import { create } from 'zustand'
import type { CallSummary } from '@/types/api'

export interface LiveTranscriptEntry {
  id: string
  text: string
  isFinal: boolean
  speaker?: string | null
}

export interface AssistMessage {
  suggested_response: string
  missing_verification: string[]
  escalate: boolean
  escalation_reason: string | null
}

interface CallStore {
  // Live call state
  callId: string | null
  isRecording: boolean
  transcript: LiveTranscriptEntry[]
  assistMsg: AssistMessage | null
  summary: CallSummary | null
  wsState: 'idle' | 'connected' | 'disconnected' | 'error'

  // Actions
  startCall: (callId: string) => void
  setWsState: (state: CallStore['wsState']) => void
  addInterim: (text: string) => void
  addFinal: (text: string, seqNo: number) => void
  setAssist: (msg: AssistMessage) => void
  setSummary: (s: CallSummary) => void
  setRecording: (v: boolean) => void
  endCall: () => void
  reset: () => void
}

const initialState = {
  callId: null,
  isRecording: false,
  transcript: [],
  assistMsg: null,
  summary: null,
  wsState: 'idle' as const,
}

export const useCallStore = create<CallStore>((set) => ({
  ...initialState,

  startCall: (callId) => set({ callId }),

  setWsState: (wsState) => set({ wsState }),

  setRecording: (isRecording) => set({ isRecording }),

  addInterim: (text) =>
    set((state) => {
      // Replace the last interim entry or append a new one
      const entries = [...state.transcript]
      const lastIdx = entries.length - 1
      if (lastIdx >= 0 && !entries[lastIdx].isFinal) {
        entries[lastIdx] = { ...entries[lastIdx], text }
        return { transcript: entries }
      }
      return {
        transcript: [
          ...entries,
          { id: `interim-${Date.now()}`, text, isFinal: false },
        ],
      }
    }),

  addFinal: (text, seqNo) =>
    set((state) => {
      // Remove any trailing interim, then add final
      const entries = state.transcript.filter((e) => e.isFinal)
      return {
        transcript: [
          ...entries,
          { id: `final-${seqNo}`, text, isFinal: true },
        ],
      }
    }),

  setAssist: (assistMsg) => set({ assistMsg }),

  setSummary: (summary) => set({ summary }),

  endCall: () => set({ isRecording: false, wsState: 'disconnected' }),

  reset: () => set(initialState),
}))
