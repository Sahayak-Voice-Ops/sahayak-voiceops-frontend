'use client'

import { useEffect, useState, useCallback } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { CallsTable } from '@/components/calls/CallsTable'
import { api } from '@/lib/api'
import type { CallListItem } from '@/types/api'
import { toast } from 'sonner'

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
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Call History</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Browse and filter all processed calls
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">All Calls</CardTitle>
        </CardHeader>
        <CardContent>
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
