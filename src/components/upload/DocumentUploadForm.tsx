'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { api } from '@/lib/api'
import { cn } from '@/lib/utils'
import { FileText, Upload, CheckCircle2, Loader2, ChevronDown, ChevronUp, Link2 } from 'lucide-react'
import { toast } from 'sonner'
import type { UploadDocumentResponse } from '@/types/api'

export function DocumentUploadForm() {
  const [file, setFile] = useState<File | null>(null)
  const [callId, setCallId] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<UploadDocumentResponse | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setDragOver(false)
    const dropped = e.dataTransfer.files[0]
    if (dropped) setFile(dropped)
  }, [])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return

    setLoading(true)
    try {
      const res = await api.uploadDocument(file, callId || undefined)
      setResult(res)
      toast.success(`Extracted ${res.extracted_chars.toLocaleString()} characters`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  function reset() {
    setFile(null)
    setCallId('')
    setResult(null)
    setPreviewOpen(false)
  }

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <FileText className="h-4 w-4 text-primary" />
          Upload Document
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        {result ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="h-8 w-8 text-green-500 flex-shrink-0" />
              <div>
                <p className="font-semibold text-sm">{result.filename}</p>
                <p className="text-xs text-muted-foreground">
                  {result.extracted_chars.toLocaleString()} characters extracted
                </p>
              </div>
            </div>

            {/* Preview collapsible */}
            <div className="rounded-md border">
              <button
                type="button"
                className="w-full flex items-center justify-between px-3 py-2 text-sm font-medium hover:bg-muted/50 transition-colors"
                onClick={() => setPreviewOpen((v) => !v)}
              >
                Extracted text preview
                {previewOpen ? (
                  <ChevronUp className="h-4 w-4" />
                ) : (
                  <ChevronDown className="h-4 w-4" />
                )}
              </button>
              {previewOpen && (
                <div className="px-3 pb-3">
                  <pre className="text-xs text-muted-foreground whitespace-pre-wrap leading-relaxed bg-muted/30 rounded p-2">
                    {result.preview}
                  </pre>
                </div>
              )}
            </div>

            <Button variant="ghost" size="sm" onClick={reset} className="self-start">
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
                loading && 'pointer-events-none opacity-60'
              )}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}
            >
              <FileText className="h-8 w-8 text-muted-foreground" />
              {file ? (
                <div className="text-center">
                  <p className="font-medium text-sm">{file.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {(file.size / 1024).toFixed(0)} KB
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <p className="text-sm font-medium">Drop PDF or image, or click to browse</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF, PNG, JPG, TIFF, BMP
                  </p>
                </div>
              )}
              <input
                ref={fileRef}
                type="file"
                accept=".pdf,.png,.jpg,.jpeg,.tiff,.bmp"
                className="hidden"
                onChange={(e) => e.target.files?.[0] && setFile(e.target.files[0])}
              />
            </div>

            {/* Optional call_id */}
            <div className="flex items-center gap-2 rounded-md border px-3 py-2">
              <Link2 className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <input
                type="text"
                placeholder="Link to call ID (optional)"
                value={callId}
                onChange={(e) => setCallId(e.target.value)}
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground font-mono"
                disabled={loading}
              />
            </div>

            <Button type="submit" disabled={!file || loading} className="w-full">
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Extracting…
                </>
              ) : (
                <>
                  <Upload className="h-4 w-4 mr-2" /> Upload & Extract
                </>
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
