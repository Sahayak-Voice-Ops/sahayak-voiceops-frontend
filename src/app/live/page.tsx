'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { AudioRecorder } from '@/components/live/AudioRecorder'
import { LiveTranscript } from '@/components/live/LiveTranscript'
import { AgentAssistPanel } from '@/components/live/AgentAssistPanel'
import { CallSummaryModal } from '@/components/live/CallSummaryModal'
import { Mic, MessageSquare, Bot, Zap } from 'lucide-react'

export default function LiveCallPage() {
  return (
    <div className="space-y-4 h-[calc(100vh-5rem)]">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium text-primary uppercase tracking-widest mb-1">
            Real-time
          </p>
          <h1 className="text-2xl font-heading font-bold tracking-tight">Live Call</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Real-time transcription and AI agent assist
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1.5">
          <Zap className="h-3 w-3" />
          <span className="font-medium">Sarvam STT active</span>
        </div>
      </div>

      {/* Three-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[260px_1fr_260px] gap-4 h-[calc(100%-5.5rem)]">
        {/* Left: Recorder controls */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 shrink-0 border-b border-border/50">
            <CardTitle className="text-xs font-heading font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-primary" />
              Call Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col pt-4">
            <AudioRecorder />
          </CardContent>
        </Card>

        {/* Center: Transcript */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 flex-shrink-0 border-b border-border/50">
            <CardTitle className="text-xs font-heading font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5 text-primary" />
              Live Transcript
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden pt-3">
            <LiveTranscript />
          </CardContent>
        </Card>

        {/* Right: Agent assist */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 flex-shrink-0 border-b border-border/50">
            <CardTitle className="text-xs font-heading font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Bot className="h-3.5 w-3.5 text-primary" />
              Agent Assist
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden pt-3">
            <AgentAssistPanel />
          </CardContent>
        </Card>
      </div>

      {/* Summary modal */}
      <CallSummaryModal />
    </div>
  )
}
