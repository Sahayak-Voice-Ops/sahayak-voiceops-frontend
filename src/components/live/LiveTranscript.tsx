'use client'

import { useEffect, useRef } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useCallStore } from '@/store/callStore'
import { cn } from '@/lib/utils'

export function LiveTranscript() {
  const transcript = useCallStore((s) => s.transcript)
  const isRecording = useCallStore((s) => s.isRecording)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [transcript])

  if (transcript.length === 0) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center text-muted-foreground space-y-2">
          <p className="text-3xl">🎙️</p>
          <p className="text-sm">
            {isRecording
              ? 'Listening… start speaking'
              : 'Start a call to see live transcript'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className="h-full pr-2">
      <div className="space-y-2 pb-2">
        {transcript.map((entry) => (
          <div
            key={entry.id}
            className={cn(
              'px-3 py-2 rounded-lg text-sm leading-relaxed transition-all',
              entry.isFinal
                ? 'bg-muted text-foreground'
                : 'text-muted-foreground italic'
            )}
          >
            {entry.text}
            {!entry.isFinal && (
              <span className="inline-block ml-1 animate-pulse">▋</span>
            )}
          </div>
        ))}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
