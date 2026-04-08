'use client'

import { useCallStore } from '@/store/callStore'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { SummaryCard } from '@/components/detail/SummaryCard'
import { Button, buttonVariants } from '@/components/ui/button'
import { TTSPlayer } from '@/components/detail/TTSPlayer'
import { Separator } from '@/components/ui/separator'
import Link from 'next/link'
import { ExternalLink } from 'lucide-react'

export function CallSummaryModal() {
  const summary = useCallStore((s) => s.summary)
  const callId = useCallStore((s) => s.callId)
  const reset = useCallStore((s) => s.reset)
  const isRecording = useCallStore((s) => s.isRecording)

  const open = !!summary && !isRecording

  return (
    <Dialog open={open} onOpenChange={(v) => !v && reset()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Call Summary</DialogTitle>
        </DialogHeader>

        <SummaryCard summary={summary} />

        {callId && summary?.summary_text && (
          <>
            <Separator />
            <TTSPlayer callId={callId} summaryText={summary.summary_text} />
          </>
        )}

        <div className="flex justify-between gap-2 pt-2">
          {callId && (
            <Link
              href={`/calls/${callId}`}
              className={buttonVariants({ variant: 'outline', size: 'sm' })}
            >
              View full call <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
            </Link>
          )}
          <Button size="sm" onClick={reset} className="ml-auto">
            Start new call
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
