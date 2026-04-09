'use client'

import { useEffect, useState, use } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { Separator } from '@/components/ui/separator'
import { CallStatusBadge } from '@/components/shared/StatusBadge'
import { TranscriptViewer } from '@/components/detail/TranscriptViewer'
import { SummaryCard } from '@/components/detail/SummaryCard'
import { ModelLogsTable } from '@/components/detail/ModelLogsTable'
import { TTSPlayer } from '@/components/detail/TTSPlayer'
import { api } from '@/lib/api'
import { formatDate, formatDurationMs, formatPhone, languageLabel } from '@/lib/utils'
import type { CallDetail } from '@/types/api'
import { toast } from 'sonner'
import { RefreshCw, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CallDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const [call, setCall] = useState<CallDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [resummarizing, setResummarizing] = useState(false)

  useEffect(() => {
    api
      .getCall(id)
      .then(setCall)
      .catch(() => toast.error('Failed to load call'))
      .finally(() => setLoading(false))
  }, [id])

  async function handleResummarize() {
    setResummarizing(true)
    try {
      await api.summarize(id)
      const updated = await api.getCall(id)
      setCall(updated)
      toast.success('Summarization complete')
    } catch {
      toast.error('Summarization failed')
    } finally {
      setResummarizing(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-96 w-full" />
      </div>
    )
  }

  if (!call) {
    return (
      <div className="text-center py-24 text-muted-foreground">
        Call not found.{' '}
        <Link href="/calls" className="underline text-primary">
          Back to calls
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <Link
              href="/calls"
              className="hover:text-foreground flex items-center gap-1"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Call History
            </Link>
          </div>
          <h1 className="text-xl font-heading font-bold font-mono tracking-tight">
            {formatPhone(call.customer_phone)}
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {formatDate(call.started_at)}
            {call.ended_at && ` → ${formatDate(call.ended_at)}`}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <CallStatusBadge status={call.call_status} />
          <Button
            size="sm"
            variant="outline"
            onClick={handleResummarize}
            disabled={resummarizing}
          >
            <RefreshCw className={`h-3.5 w-3.5 mr-1.5 ${resummarizing ? 'animate-spin' : ''}`} />
            Re-summarize
          </Button>
        </div>
      </div>

      {/* Metadata */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
        {[
          { label: 'Language', value: languageLabel(call.language_detected) },
          { label: 'STT Provider', value: call.stt_provider },
          { label: 'LLM Provider', value: call.llm_provider },
          { label: 'Avg Latency', value: formatDurationMs(call.avg_latency_ms) },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-lg border bg-muted/30 px-3 py-2">
            <div className="text-xs text-muted-foreground">{label}</div>
            <div className="font-medium mt-0.5">{value}</div>
          </div>
        ))}
      </div>

      <Separator />

      {/* Tabs */}
      <Tabs defaultValue="transcript">
        <TabsList className="mb-4">
          <TabsTrigger value="transcript">
            Transcript ({call.transcript.length})
          </TabsTrigger>
          <TabsTrigger value="summary">Summary</TabsTrigger>
          <TabsTrigger value="logs">
            Model Logs ({call.model_logs.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transcript">
          <Card>
            <CardContent className="pt-4">
              <TranscriptViewer chunks={call.transcript} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="summary">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Call Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <SummaryCard summary={call.summary} />
              <Separator />
              <TTSPlayer
                callId={call.id}
                summaryText={call.summary?.summary_text ?? null}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logs">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">LLM Observability</CardTitle>
            </CardHeader>
            <CardContent>
              <ModelLogsTable logs={call.model_logs} />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
