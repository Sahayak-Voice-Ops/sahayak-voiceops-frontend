'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { AudioStreamWS } from '@/lib/ws'
import { useCallStore } from '@/store/callStore'
import { toast } from 'sonner'
import { Mic, MicOff, Square, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { WsMessage } from '@/types/api'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8000'

export function AudioRecorder() {
  const [phone, setPhone] = useState('')
  const wsRef = useRef<AudioStreamWS | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const processorRef = useRef<ScriptProcessorNode | null>(null)

  const {
    callId,
    isRecording,
    wsState,
    startCall,
    setWsState,
    addInterim,
    addFinal,
    setAssist,
    setSummary,
    setRecording,
    endCall,
    reset,
  } = useCallStore()

  const handleWsMessage = useCallback(
    (msg: WsMessage) => {
      switch (msg.type) {
        case 'session_start':
          startCall(msg.call_id)
          toast.success(`Call started — ID: ${msg.call_id.slice(0, 8)}…`)
          break
        case 'interim':
          addInterim(msg.text)
          break
        case 'final':
          addFinal(msg.text, msg.sequence_no)
          break
        case 'assist':
          setAssist({
            suggested_response: msg.suggested_response,
            missing_verification: msg.missing_verification,
            escalate: msg.escalate,
            escalation_reason: msg.escalation_reason,
          })
          break
        case 'summary':
          setSummary({
            summary_text: msg.summary_text,
            intent: msg.intent,
            urgency: msg.urgency,
            sentiment: msg.sentiment,
            follow_up_required: msg.follow_up_required,
            action_items: msg.action_items,
          })
          break
        case 'error':
          toast.error(`Server error: ${msg.message}`)
          break
        case 'session_end':
          endCall()
          break
      }
    },
    [startCall, addInterim, addFinal, setAssist, setSummary, endCall]
  )

  async function startRecording() {
    reset()

    let stream: MediaStream
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true })
    } catch {
      toast.error('Microphone access denied')
      return
    }
    streamRef.current = stream

    const ws = new AudioStreamWS(handleWsMessage, (state) => {
      setWsState(state === 'connected' ? 'connected' : state === 'error' ? 'error' : 'disconnected')
      if (state === 'error') toast.error('WebSocket error')
    })
    ws.connect(phone || undefined)
    wsRef.current = ws

    // Wait for WS to open before starting MediaRecorder
    await new Promise<void>((resolve) => {
      const check = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
          clearInterval(check)
          resolve()
        }
      }, 50)
      setTimeout(() => { clearInterval(check); resolve() }, 3000)
    })

    // Capture raw PCM (Int16, 16kHz mono) — what Pipecat expects
    const audioCtx = new AudioContext({ sampleRate: 16000 })
    audioCtxRef.current = audioCtx
    const source = audioCtx.createMediaStreamSource(stream)
    // 512 samples = 32ms at 16kHz — small enough for low latency
    const processor = audioCtx.createScriptProcessor(512, 1, 1)
    processorRef.current = processor

    processor.onaudioprocess = (e) => {
      if (ws.readyState !== WebSocket.OPEN) return
      const float32 = e.inputBuffer.getChannelData(0)
      // Convert Float32 [-1, 1] to Int16
      const int16 = new Int16Array(float32.length)
      for (let i = 0; i < float32.length; i++) {
        int16[i] = Math.max(-32768, Math.min(32767, float32[i] * 32768))
      }
      ws.sendAudio(int16.buffer)
    }

    source.connect(processor)
    processor.connect(audioCtx.destination)
    setRecording(true)
  }

  function stopRecording() {
    processorRef.current?.disconnect()
    audioCtxRef.current?.close()
    streamRef.current?.getTracks().forEach((t) => t.stop())
    wsRef.current?.endCall()
    wsRef.current?.disconnect()
    setRecording(false)
    endCall()
  }

  const isIdle = !isRecording && wsState === 'idle'

  return (
    <div className="space-y-4">
      {/* Phone input */}
      {isIdle && (
        <div className="flex items-center gap-2 rounded-md border px-3 py-2">
          <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
          <input
            type="tel"
            placeholder="Customer phone (optional)"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
        </div>
      )}

      {/* Mic button */}
      <div className="flex flex-col items-center gap-3">
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={cn(
            'relative h-20 w-20 rounded-full flex items-center justify-center transition-all duration-200 shadow-lg',
            isRecording
              ? 'bg-red-500 hover:bg-red-600 text-white scale-110'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          )}
        >
          {isRecording ? (
            <>
              <Square className="h-8 w-8" />
              <span className="absolute -inset-1 rounded-full border-2 border-red-400 animate-ping opacity-40" />
            </>
          ) : (
            <Mic className="h-8 w-8" />
          )}
        </button>

        <div className="text-center">
          <p className="text-sm font-medium">
            {isRecording ? 'Recording…' : 'Start Call'}
          </p>
          {callId && (
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              {callId.slice(0, 8)}…
            </p>
          )}
          {wsState === 'error' && (
            <p className="text-xs text-red-500 mt-0.5">Connection error</p>
          )}
        </div>

        {isRecording && (
          <Button variant="outline" size="sm" onClick={stopRecording}>
            <MicOff className="h-3.5 w-3.5 mr-1.5" />
            End Call
          </Button>
        )}
      </div>

      {/* Instructions */}
      {isIdle && (
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          Click the mic to start a live call. Speak naturally — the transcript
          will appear in real time as you talk.
        </p>
      )}
    </div>
  )
}
