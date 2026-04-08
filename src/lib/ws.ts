import type { WsMessage } from '@/types/api'

const WS_BASE = process.env.NEXT_PUBLIC_WS_URL ?? 'ws://localhost:8000'

export type WsEventHandler = (msg: WsMessage) => void
export type WsStateHandler = (state: 'connected' | 'disconnected' | 'error') => void

export class AudioStreamWS {
  private ws: WebSocket | null = null
  private onMessage: WsEventHandler
  private onState: WsStateHandler

  constructor(onMessage: WsEventHandler, onState: WsStateHandler) {
    this.onMessage = onMessage
    this.onState = onState
  }

  connect(customerPhone?: string) {
    const url = customerPhone
      ? `${WS_BASE}/stream/audio?customer_phone=${encodeURIComponent(customerPhone)}`
      : `${WS_BASE}/stream/audio`

    this.ws = new WebSocket(url)
    this.ws.binaryType = 'arraybuffer'

    this.ws.onopen = () => this.onState('connected')

    this.ws.onmessage = (event) => {
      if (typeof event.data === 'string') {
        try {
          const msg = JSON.parse(event.data) as WsMessage
          this.onMessage(msg)
        } catch {
          console.error('WS: failed to parse message', event.data)
        }
      }
    }

    this.ws.onerror = () => this.onState('error')
    this.ws.onclose = () => this.onState('disconnected')
  }

  sendAudio(chunk: Blob | ArrayBuffer) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(chunk)
    }
  }

  endCall() {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ action: 'end_call' }))
    }
  }

  disconnect() {
    this.ws?.close()
    this.ws = null
  }

  get readyState() {
    return this.ws?.readyState ?? WebSocket.CLOSED
  }
}
