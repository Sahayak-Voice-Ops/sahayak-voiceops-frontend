'use client'

import { ScrollArea } from '@/components/ui/scroll-area'
import { cn, formatDurationMs } from '@/lib/utils'
import type { TranscriptChunk } from '@/types/api'

const SPEAKER_COLORS = [
  'bg-blue-500',
  'bg-purple-500',
  'bg-green-500',
  'bg-orange-500',
  'bg-pink-500',
]

function getSpeakerIndex(speaker: string | null): number {
  if (!speaker) return 0
  const match = speaker.match(/\d+/)
  return match ? parseInt(match[0], 10) % SPEAKER_COLORS.length : 0
}

function getSpeakerLabel(speaker: string | null): string {
  if (!speaker) return 'Speaker'
  const match = speaker.match(/\d+/)
  return match ? (parseInt(match[0], 10) === 0 ? 'Agent' : `Customer`) : 'Speaker'
}

interface Props {
  chunks: TranscriptChunk[]
}

export function TranscriptViewer({ chunks }: Props) {
  if (chunks.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground text-sm">
        No transcript available for this call.
      </div>
    )
  }

  return (
    <ScrollArea className="h-[480px] pr-4">
      <div className="space-y-3">
        {chunks.map((chunk) => {
          const idx = getSpeakerIndex(chunk.speaker)
          const label = getSpeakerLabel(chunk.speaker)
          const isAgent = chunk.speaker === 'SPEAKER_00'

          return (
            <div
              key={chunk.id}
              className={cn(
                'flex gap-3',
                isAgent ? 'flex-row' : 'flex-row-reverse'
              )}
            >
              {/* Avatar */}
              <div
                className={cn(
                  'flex-shrink-0 h-7 w-7 rounded-full flex items-center justify-center text-white text-xs font-semibold mt-0.5',
                  SPEAKER_COLORS[idx]
                )}
              >
                {label[0]}
              </div>

              {/* Bubble */}
              <div className={cn('max-w-[75%]', isAgent ? '' : '')}>
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-medium text-muted-foreground">
                    {label}
                  </span>
                  {(chunk.start_ms != null) && (
                    <span className="text-xs text-muted-foreground/60">
                      {formatDurationMs(chunk.start_ms)}
                      {chunk.end_ms != null && ` – ${formatDurationMs(chunk.end_ms)}`}
                    </span>
                  )}
                </div>
                <div
                  className={cn(
                    'rounded-xl px-3 py-2 text-sm leading-relaxed',
                    isAgent
                      ? 'bg-muted text-foreground rounded-tl-none'
                      : 'bg-primary text-primary-foreground rounded-tr-none'
                  )}
                >
                  {chunk.text}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </ScrollArea>
  )
}
