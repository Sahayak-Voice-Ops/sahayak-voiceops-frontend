'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { api } from '@/lib/api'
import type { SarvamVoice } from '@/types/api'
import { Play, Square, Volume2 } from 'lucide-react'
import { toast } from 'sonner'

const VOICES: { value: SarvamVoice; label: string }[] = [
  { value: 'meera', label: 'Meera (F)' },
  { value: 'pavithra', label: 'Pavithra (F)' },
  { value: 'maitreyi', label: 'Maitreyi (F)' },
  { value: 'diya', label: 'Diya (F)' },
  { value: 'misha', label: 'Misha (F)' },
  { value: 'maya', label: 'Maya (F)' },
  { value: 'arvind', label: 'Arvind (M)' },
  { value: 'amol', label: 'Amol (M)' },
  { value: 'amartya', label: 'Amartya (M)' },
  { value: 'neel', label: 'Neel (M)' },
  { value: 'vian', label: 'Vian (M)' },
  { value: 'arjun', label: 'Arjun (M)' },
]

interface Props {
  callId: string
  summaryText: string | null
}

export function TTSPlayer({ callId, summaryText }: Props) {
  const [voice, setVoice] = useState<SarvamVoice>('meera')
  const [playing, setPlaying] = useState(false)
  const [loading, setLoading] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  async function handlePlay() {
    if (playing) {
      audioRef.current?.pause()
      setPlaying(false)
      return
    }

    setLoading(true)
    try {
      const url = api.ttsUrl(callId, voice)
      const res = await fetch(url)
      if (!res.ok) throw new Error('TTS request failed')
      const blob = await res.blob()
      const objUrl = URL.createObjectURL(blob)

      if (audioRef.current) {
        audioRef.current.pause()
        URL.revokeObjectURL(audioRef.current.src)
      }

      const audio = new Audio(objUrl)
      audioRef.current = audio
      audio.onended = () => setPlaying(false)
      audio.onerror = () => {
        toast.error('Audio playback failed')
        setPlaying(false)
      }
      await audio.play()
      setPlaying(true)
    } catch {
      toast.error('Could not generate TTS audio')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-3 p-4 rounded-lg border bg-muted/30">
      <Volume2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
      <span className="text-sm text-muted-foreground flex-1">
        {summaryText
          ? 'Play summary as spoken audio'
          : 'No summary text available'}
      </span>
      <Select
        value={voice}
        onValueChange={(v) => setVoice(v as SarvamVoice)}
        disabled={!summaryText}
      >
        <SelectTrigger className="w-40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {VOICES.map((v) => (
            <SelectItem key={v.value} value={v.value}>
              {v.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Button
        size="sm"
        onClick={handlePlay}
        disabled={!summaryText || loading}
        variant={playing ? 'destructive' : 'default'}
      >
        {playing ? (
          <>
            <Square className="h-3 w-3 mr-1.5" /> Stop
          </>
        ) : (
          <>
            <Play className="h-3 w-3 mr-1.5" /> {loading ? 'Loading…' : 'Play'}
          </>
        )}
      </Button>
    </div>
  )
}
