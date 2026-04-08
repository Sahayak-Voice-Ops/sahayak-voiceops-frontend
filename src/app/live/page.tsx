'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { AudioRecorder } from '@/components/live/AudioRecorder'
import { LiveTranscript } from '@/components/live/LiveTranscript'
import { AgentAssistPanel } from '@/components/live/AgentAssistPanel'
import { CallSummaryModal } from '@/components/live/CallSummaryModal'
import { Mic, MessageSquare, Bot } from 'lucide-react'

export default function LiveCallPage() {
  return (
    <div className="space-y-4 h-[calc(100vh-7rem)]">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Live Call</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Real-time transcription and AI agent assist
        </p>
      </div>

      <Separator />

      {/* Three-column layout */}
      <div className="grid grid-cols-1 md:grid-cols-[280px_1fr_280px] gap-4 h-[calc(100%-5rem)]">
        {/* Left: Recorder controls */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm flex items-center gap-1.5">
              <Mic className="h-3.5 w-3.5 text-primary" />
              Call Controls
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <AudioRecorder />
          </CardContent>
        </Card>

        {/* Center: Transcript */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 flex-shrink-0">
            <CardTitle className="text-sm flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5 text-primary" />
              Live Transcript
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden">
            <LiveTranscript />
          </CardContent>
        </Card>

        {/* Right: Agent assist */}
        <Card className="flex flex-col overflow-hidden">
          <CardHeader className="pb-3 flex-shrink-0">
            <CardTitle className="text-sm flex items-center gap-1.5">
              <Bot className="h-3.5 w-3.5 text-primary" />
              Agent Assist
            </CardTitle>
          </CardHeader>
          <CardContent className="flex-1 overflow-hidden">
            <AgentAssistPanel />
          </CardContent>
        </Card>
      </div>

      {/* Summary modal (pops up after call ends) */}
      <CallSummaryModal />
    </div>
  )
}
