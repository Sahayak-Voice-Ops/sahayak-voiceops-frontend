'use client'

import { useState, useRef, useCallback } from 'react'
import { Button, buttonVariants } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import { Upload, FileAudio, Phone, CheckCircle2, Loader2, ExternalLink } from 'lucide-react'
import { toast } from 'sonner'
import Link from 'next/link'
import type { CallListItem } from '@/types/api'

type UploadState = 'idle' | 'uploading' | 'polling' | 'done' | 'error'

export function AudioUploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [phone, setPhone] = useState('')
  const [state, setState] = useState<UploadState>('idle')
  const [callId, setCallId] = useState<string | null>(null)
  const [callResult, setCallResult] = useState<CallListItem | null>(null)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return

    setState('uploading')
    try {
      const { call_id } = await api.uploadAudio(file, phone || undefined)
      setCallId(call_id)
      toast.success(`Processing started — call ID: ${call_id}`)
      setState('polling')

      // Poll until call_status !== 'in_progress'
      pollRef.current = setInterval(async () => {
        try {
          const result = await api.getCall(call_id)
          if (result.call_status !== 'in_progress') {
            clearInterval(pollRef.current!)
            setCallResult(result as unknown as CallListItem)
            setState('done')
          }
        } catch {
          // keep polling
        }
      }, 3000)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed')
      setState('error')
    }
  }

  function reset() {
    if (pollRef.current) clearInterval(pollRef.current)
    setFile(null)
    setPhone('')
    setCallId(null)
    setCallResult(null)
    setState('idle')
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FileAudio className="h-4 w-4 text-primary" />
          Upload Audio
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        {state === 'done' && callResult ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center">
            <CheckCircle2 className="h-12 w-12 text-green-500" />
            <div>
              <p className="font-semibold">Processing complete</p>
              <p className="text-sm text-muted-foreground mt-1">
                Status:{' '}
                <Badge variant="outline">{callResult.call_status}</Badge>
              </p>
            </div>
            <Link href={`/calls/${callId}`} className={buttonVariants({ size: 'sm' })}>
              View Call <ExternalLink className="h-3.5 w-3.5 ml-1.5" />
            </Link>
            <Button variant="ghost" size="sm" onClick={reset}>
              Upload another
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 flex-1">
            {/* Drop zone */}
            <div
              className={cn(
                'flex-1 min-h-40 border-2 border-dashed rounded-lg flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors',
                dragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/30 hover:border-primary/50',
                state !== 'idle' && 'pointer-events-none opacity-60'
              )}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <Upload className="h-8 w-8 text-muted-foreground" />
              {file ? (
                <div className="text-center">
                  <p className="font-medium text-sm">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-sm font-medium">Drop audio file or click to browse</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    MP3, WAV, WebM, OGG up to 50 MB
                  </p>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="audio/*"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0])}
              />
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2 rounded-md border px-3 py-2">
              <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <input
                type="tel"
                placeholder="Customer phone (optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                disabled={state !== 'idle'}
              />
            </div>

            {/* Progress / submit */}
            {state === 'polling' && (
              <div className="space-y-1">
                <Progress value={null} className="animate-pulse h-1.5" />
                <p className="text-xs text-muted-foreground text-center">
                  Transcribing & summarising… call ID:{' '}
                  <span className="font-mono">{callId}</span>
                </p>
              </div>
            )}

            <Button
              type="submit"
              disabled={!file || state !== 'idle'}
              className="w-full"
            >
              {state === 'uploading' ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Uploading…
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" /> Upload & Transcribe
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
