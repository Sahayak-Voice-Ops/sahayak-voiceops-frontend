'use client'

import { useEffect, useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CallsTable } from '@/components/calls/CallsTable'
import { api } from '@/lib/api'
import type { CallListItem } from '@/types/api'
import { toast } from 'sonner'
import { List } from 'lucide-react'

const PAGE_SIZE = 20

export default function CallsPage() {
  const [calls, setCalls] = useState<CallListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [status, setStatus] = useState('all')
  const [offset, setOffset] = useState(0)

  const load = useCallback(
    (newOffset: number, newStatus: string) => {
      setLoading(true)
      api
        .getCalls({
          limit: PAGE_SIZE,
          offset: newOffset,
          status: newStatus === 'all' ? undefined : newStatus,
        })
        .then(setCalls)
        .catch(() => toast.error('Failed to load calls'))
        .finally(() => setLoading(false))
    },
    []
  )

  useEffect(() => {
    load(offset, status)
  }, [load, offset, status])

  const handleStatusChange = (s: string) => {
    setOffset(0)
    setStatus(s)
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="text-xs font-medium text-primary uppercase tracking-widest mb-1">
          Logs
        </p>
        <h1 className="text-2xl font-heading font-bold tracking-tight">Call History</h1>
        <p className="text-muted-foreground text-sm mt-1">
          Browse and filter all processed calls
        </p>
      </div>

      <Card>
        <CardHeader className="pb-3 border-b border-border/50">
          <CardTitle className="text-xs font-heading font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
            <List className="h-3.5 w-3.5 text-primary" />
            All Calls
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4">
          <CallsTable
            calls={calls}
            loading={loading}
            status={status}
            offset={offset}
            pageSize={PAGE_SIZE}
            onStatusChange={handleStatusChange}
            onNext={() => setOffset((o) => o + PAGE_SIZE)}
            onPrev={() => setOffset((o) => Math.max(0, o - PAGE_SIZE))}
          />
        </CardContent>
      </Card>
    </div>
  )
}
